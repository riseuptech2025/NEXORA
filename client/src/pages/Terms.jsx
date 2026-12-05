// src/pages/Terms.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { POLICIES } from '../data/policies';

// ---------- Card grid (index page) ----------
function PoliciesIndex() {
  const navigate = useNavigate();
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Legal &amp; Policies</h1>
        <p className="mt-2 text-gray-600">
          Everything you need to know about how Nexora works, your rights, and our commitments.
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Operated by Riseup-Tech Software Company Pvt. Ltd. · Nepal
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {POLICIES.map((policy) => (
          <button
            key={policy.slug}
            onClick={() => navigate(`/terms/${policy.slug}`)}
            className="group text-left bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-[#00A3FF] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#00A3FF] focus:ring-offset-2"
          >
            <div className="text-3xl mb-3">{policy.icon}</div>
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-[#00A3FF] transition-colors">
              {policy.title}
            </h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{policy.short}</p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-[#00A3FF]">
              Read more
              <svg
                className="ml-1 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------- Single policy detail view ----------
function PolicyDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const policy = POLICIES.find((p) => p.slug === slug);

  if (!policy) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Policy not found</h1>
        <button
          onClick={() => navigate('/terms')}
          className="text-[#00A3FF] hover:underline font-medium"
        >
          ← Back to all policies
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate('/terms')}
        className="inline-flex items-center text-sm font-medium text-[#00A3FF] hover:underline mb-6"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        All policies
      </button>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
        <div className="text-4xl mb-3">{policy.icon}</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{policy.title}</h1>
        <p className="mt-1 text-sm text-gray-500">Nexora · Riseup-Tech Software Company Pvt. Ltd.</p>

        <div className="mt-6 text-gray-700">
          {policy.content}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap gap-4 text-sm">
          <a
            href="mailto:mail@riseuptech.com.np"
            className="text-[#00A3FF] hover:underline font-medium"
          >
            mail@riseuptech.com.np
          </a>
          <button
            onClick={() => navigate('/terms')}
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            View all policies
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Main export: chooses index vs detail based on route ----------
export default function Terms() {
  const { slug } = useParams();
  return slug ? <PolicyDetail /> : <PoliciesIndex />;
}