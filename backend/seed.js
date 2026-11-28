/**
 * seed.js — Bootstrap / promote a super admin
 *
 * Usage:
 *   node seed.js                          # interactive prompts
 *   node seed.js --email a@b.com --name "A" --password "secret123"
 *   node seed.js --email a@b.com --promote   # promote existing user, no password needed
 *
 * Behavior:
 *   - If a user with the email EXISTS:
 *       → promotes them to isAdmin=true, adminRole='superadmin'
 *       → (with --promote) does NOT touch password/name
 *       → (without --promote) updates name + password if provided
 *   - If no user exists:
 *       → creates a new super admin
 *   - Idempotent: safe to run repeatedly.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const readline = require('readline');
const User = require('./models/User');

/* ---------------- CLI arg parsing ---------------- */
function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key] = true; // boolean flag
      } else {
        args[key] = next;
        i++;
      }
    } else {
      args._.push(a);
    }
  }
  return args;
}

/* ---------------- Interactive prompts ---------------- */
function ask(question, { mask = false } = {}) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });

  return new Promise((resolve) => {
    if (!mask) {
      rl.question(question, (answer) => {
        rl.close();
        resolve(answer.trim());
      });
      return;
    }
    // Masked input for passwords
    process.stdout.write(question);
    let input = '';
    const onData = (char) => {
      char = char.toString();
      switch (char) {
        case '\n':
        case '\r':
        case '\u0004':
          process.stdin.removeListener('data', onData);
          process.stdout.write('\n');
          rl.close();
          resolve(input);
          break;
        case '\u0003': // Ctrl+C
          process.exit(1);
          break;
        case '\u007f': // Backspace
          if (input.length > 0) {
            input = input.slice(0, -1);
            process.stdout.write('\b \b');
          }
          break;
        default:
          input += char;
          process.stdout.write('*');
      }
    };
    process.stdin.on('data', onData);
    process.stdin.resume();
  });
}

/* ---------------- Main ---------------- */
(async () => {
  const args = parseArgs(process.argv);

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('❌ MONGODB_URI not found in .env');
    process.exit(1);
  }

  console.log('🔌 Connecting to MongoDB…');
  await mongoose.connect(uri);
  console.log('✅ Connected\n');

  try {
    // --- Resolve inputs ---
    const email = (args.email || (await ask('Super admin email: ')))
      .toLowerCase()
      .trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Invalid email');
    }

    const existing = await User.findOne({ email }).select('+password');

    let user;
    let promoted = false;

    if (existing) {
      console.log(`ℹ️  User already exists: ${existing.name} <${existing.email}>`);

      if (args.promote) {
        console.log('→ --promote mode: keeping existing name & password.');
        user = existing;
      } else {
        const name = args.name || (await ask(`Name [${existing.name}]: `)) || existing.name;
        let password = args.password;
        if (!password) {
          password = await ask('New password (leave blank to keep current): ', { mask: true });
        }

        if (password) {
          if (password.length < 8) throw new Error('Password must be at least 8 characters');
          existing.password = await bcrypt.hash(password, 10);
          console.log('→ Password updated.');
        } else {
          console.log('→ Password unchanged.');
        }
        existing.name = name;
        user = existing;
      }

      // Promote
      user.isAdmin = true;
      user.isBlocked = false;
      user.adminRole = 'superadmin';
      if (!user.isVerified) user.isVerified = true;

      await user.save();
      promoted = true;

      console.log(`\n✅ Promoted to SUPER ADMIN: ${user.name} <${user.email}>`);
      console.log(`   isAdmin      = true`);
      console.log(`   adminRole    = superadmin`);
      console.log(`   isBlocked    = false`);
    } else {
      // --- Create new super admin ---
      const name = args.name || (await ask('Super admin name: '));
      let password = args.password;
      if (!password) {
        password = await ask('Super admin password (min 8 chars): ', { mask: true });
      }
      const confirm = args.password ? password : await ask('Confirm password: ', { mask: true });

      if (!name) throw new Error('Name is required');
      if (password !== confirm) throw new Error('Passwords do not match');
      if (password.length < 8) throw new Error('Password must be at least 8 characters');

      const hash = await bcrypt.hash(password, 10);

      user = await User.create({
        name: name.trim(),
        email,
        password: hash,
        isAdmin: true,
        adminRole: 'superadmin',
        isBlocked: false,
        isVerified: true,
      });

      console.log(`\n✅ Created new SUPER ADMIN: ${user.name} <${user.email}>`);
    }

    // --- Safety summary ---
    const superAdminCount = await User.countDocuments({
      isAdmin: true,
      adminRole: 'superadmin',
      isBlocked: false,
    });
    console.log(`\n📊 Active super admins: ${superAdminCount}`);

    if (!promoted && superAdminCount === 0) {
      console.warn('⚠️  Warning: no active super admins remain. Something is wrong.');
    }

    console.log('\n🎉 Done. You can log in at your admin panel with this account.');
  } catch (err) {
    console.error('\n❌ Error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();