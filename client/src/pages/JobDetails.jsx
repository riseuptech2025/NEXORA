import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, MapPin, Clock, Building2, Globe, Mail, Phone,
  ExternalLink, CheckCircle2, Briefcase, ShieldCheck, Calendar,
  Heart, MessageCircle, Share, Bookmark, Send, ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isGuest } = useAuth();
  const token = localStorage.getItem('nexora_token');

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Interaction States
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [sharesCount, setSharesCount] = useState(0);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.getJobDetails(id, token);
        setData(res);
        
        // Initialize interaction state from DB
        setIsLiked(res.job.likes?.includes(user?.id));
        setIsSaved(res.job.saves?.includes(user?.id));
        setLikesCount(res.job.likes?.length || 0);
        setSharesCount(res.job.shares || 0);
        setComments(res.job.comments || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, token, user?.id]);

  const handleLike = async () => {
    if (isGuest) return navigate('/login', { state: { from: `/job/${id}` } });
    try {
      const res = await api.toggleJobLike(id, token);
      setIsLiked(res.isLiked);
      setLikesCount(res.likesCount);
    } catch (err) { console.error(err); }
  };

  const handleSave = async () => {
    if (isGuest) return navigate('/login', { state: { from: `/job/${id}` } });
    try {
      const res = await api.toggleJobSave(id, token);
      setIsSaved(res.isSaved);
    } catch (err) { console.error(err); }
  };

  const handleShare = async () => {
    if (isGuest) return navigate('/login', { state: { from: `/job/${id}` } });
    try {
      const res = await api.shareJob(id, token);
      setSharesCount(res.sharesCount);
      navigator.clipboard.writeText(`${window.location.origin}/job/${id}`);
      alert('Job link copied to clipboard!');
    } catch (err) { console.error(err); }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (isGuest) return navigate('/login', { state: { from: `/job/${id}` } });
    if (!commentText.trim()) return;
    setIsSubmittingComment(true);
    try {
      const res = await api.addJobComment(id, commentText, token);
      setComments([...comments, res.comment]);
      setCommentText('');
    } catch (err) { console.error(err); } finally { setIsSubmittingComment(false); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#F4F7FE]"><div className="w-8 h-8 border-4 border-[#00A3FF] border-t-transparent rounded-full animate-spin"></div></div>;
  if (!data) return <div className="min-h-screen flex items-center justify-center text-red-500 font-bold">Job not found</div>;

  const { job, relatedJobs } = data;
  const company = job.business;

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-4 pt-6">
        
        <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2 text-gray-600 font-bold hover:text-[#00A3FF] transition">
          <ArrowLeft size={20} /> Back to Jobs
        </button>

        {/* Hero Section */}
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="relative bg-[#031A4A] rounded-3xl overflow-hidden shadow-xl mb-6">
          {job.postImageUrl && (
            <div className="absolute inset-0">
              <img src={job.postImageUrl} alt={job.title} className="w-full h-full object-cover opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031A4A] via-[#031A4A]/80 to-transparent" />
            </div>
          )}
          
          <div className="relative z-10 p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-[#00A3FF] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{job.type}</span>
              <span className="bg-white/10 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">{job.category}</span>
              <span className="text-blue-200 text-xs flex items-center gap-1"><Clock size={12}/> Apply by {new Date(job.applicationDeadline).toLocaleDateString()}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">{job.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 md:gap-8 mb-8">
              <div className="flex items-center gap-2 text-blue-100"><MapPin size={18} className="text-[#00A3FF]" /> {job.location}</div>
              <div className="flex items-center gap-2 text-blue-100"><Briefcase size={18} className="text-[#00A3FF]" /> {job.workType}</div>
              <div className="flex items-center gap-2 text-blue-100 font-bold text-lg">
                {job.type === 'Job' ? (job.salary || 'Negotiable') : (job.stipend || 'Unpaid')}
              </div>
            </div>

            <button 
  onClick={() => navigate(isGuest ? '/login' : `/job/${job._id}/apply`, isGuest ? { state: { from: `/job/${job._id}` } } : undefined)}
  className="w-full md:w-auto bg-gradient-to-r from-[#00A3FF] to-[#0055FF] text-white font-bold py-3 px-10 rounded-xl shadow-lg hover:opacity-90 transition transform hover:scale-105"
>
  {isGuest ? 'Log in to Apply' : 'Apply for this position'}
</button>
          </div>
        </motion.div>

        {/* Interaction Bar */}
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2 flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 sm:gap-4">
            <button onClick={handleLike} className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-bold transition ${isLiked ? 'text-[#00A3FF] bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}>
              <Heart size={18} className={isLiked ? 'fill-[#00A3FF]' : ''} /> {likesCount} Likes
            </button>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-bold text-gray-600">
              <MessageCircle size={18} /> {comments.length} Comments
            </div>
            <button onClick={handleShare} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition">
              <Share size={18} /> {sharesCount} Shares
            </button>
          </div>
          <button onClick={handleSave} className={`p-2 rounded-xl transition ${isSaved ? 'text-[#00A3FF] bg-blue-50' : 'text-gray-400 hover:bg-gray-50'}`}>
            <Bookmark size={20} className={isSaved ? 'fill-[#00A3FF]' : ''} />
          </button>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Job Description</h2>
              <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-wrap mb-8">{job.description}</p>

              {job.type === 'Job' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Salary</h3>
                    <p className="text-gray-900 font-bold">{job.salary || 'Negotiable'}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Experience</h3>
                    <p className="text-gray-900 font-bold">{job.experience || 'Any'}</p>
                  </div>
                  <div className="md:col-span-2 bg-gray-50 p-4 rounded-xl">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Eligibility</h3>
                    <p className="text-gray-900 font-bold">{job.eligibility || 'Not specified'}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Stipend</h3>
                      <p className="text-gray-900 font-bold">{job.stipend || 'Unpaid'}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Duration</h3>
                      <p className="text-gray-900 font-bold">{job.duration || 'Not specified'}</p>
                    </div>
                  </div>
                  
                  {job.requirements?.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 mb-2">Requirements</h3>
                      <ul className="list-disc pl-5 text-gray-600 space-y-1 text-sm">
                        {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
                      </ul>
                    </div>
                  )}

                  {job.responsibilities?.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 mb-2">Responsibilities</h3>
                      <ul className="list-disc pl-5 text-gray-600 space-y-1 text-sm">
                        {job.responsibilities.map((res, i) => <li key={i}>{res}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </motion.div>

            {/* Comments Section */}
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Discussion</h2>
              
              {/* Add Comment */}
              <form onSubmit={handleCommentSubmit} className="flex gap-2 mb-6">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} className="w-10 h-10 rounded-full bg-blue-50" />
                <input 
                  type="text" 
                  placeholder={isGuest ? 'Log in to comment' : 'Ask a question or leave a comment...'} 
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 text-sm outline-none focus:border-[#00A3FF] transition"
                  disabled={isGuest}
                />
                <button type="submit" disabled={isSubmittingComment || !commentText.trim()} className="bg-[#00A3FF] text-white px-4 py-2 rounded-full font-bold text-sm disabled:opacity-50 hover:bg-blue-600 transition flex items-center gap-1">
                  <Send size={14} /> Post
                </button>
              </form>

              {/* Comment List */}
              <div className="space-y-4">
                {comments.length > 0 ? comments.map((comment, i) => (
                  <div key={i} className="flex gap-3">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.user?.name || 'User'}`} className="w-9 h-9 rounded-full bg-gray-50 shrink-0" />
                    <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-none flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-sm text-gray-900">{comment.user?.name || 'User'}</span>
                        <span className="text-[10px] text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                      </div>
                      <span className="text-sm text-gray-700">{comment.text}</span>
                    </div>
                  </div>
                )) : (
                  <p className="text-center text-gray-400 text-sm">No comments yet. Be the first to start the discussion!</p>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Company */}
          <div className="space-y-6">
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">About the Company</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl border border-gray-100 overflow-hidden flex items-center justify-center bg-gray-50 shrink-0">
                  {company?.logoUrl ? <img src={company.logoUrl} className="w-full h-full object-cover" /> : <Building2 size={24} className="text-gray-400" />}
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-900 flex items-center gap-1">
                    {company?.brandName || company?.legalName}
                    {company?.status === 'Verified' && <ShieldCheck size={16} className="text-[#00A3FF]" />}
                  </h4>
                  <p className="text-xs text-gray-500">{company?.fullAddress}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-6 line-clamp-4">{company?.description || 'No description available.'}</p>
              
              <div className="space-y-3 pt-4 border-t border-gray-100">
                {company?.website && <a href={company.website} target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#00A3FF] transition"><Globe size={16} /> {company.website}</a>}
                {company?.companyEmail && <a href={`mailto:${company.companyEmail}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#00A3FF] transition"><Mail size={16} /> {company.companyEmail}</a>}
                {company?.contactNumber && <span className="flex items-center gap-2 text-sm text-gray-600"><Phone size={16} /> {company.contactNumber}</span>}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Jobs */}
        {relatedJobs?.length > 0 && (
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Related Opportunities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedJobs.map(relJob => (
                <div key={relJob._id} onClick={() => navigate(`/job/${relJob._id}`)} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center shrink-0">
                        {relJob.business?.logoUrl ? <img src={relJob.business.logoUrl} className="w-full h-full object-cover" /> : <Building2 size={14} className="text-gray-400" />}
                      </div>
                      <span className="text-[10px] font-bold text-gray-500 truncate">{relJob.business?.brandName || relJob.business?.legalName}</span>
                    </div>
                    <h3 className="font-bold text-sm text-gray-900 leading-tight mb-1">{relJob.title}</h3>
                    <p className="text-[10px] text-gray-500 mb-3">{relJob.location} • {relJob.workType}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{relJob.type}</span>
                    <ChevronRight size={14} className="text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}