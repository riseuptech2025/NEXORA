import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import PostCard from '../components/PostCard';

export default function PostDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const token = localStorage.getItem('nexora_token');
  const commentId = searchParams.get('commentId');
  const replyId = searchParams.get('replyId');
  const [loadResult, setLoadResult] = useState(null);
  const focusedTarget = useRef(false);
  const requestKey = `${id}:${token || ''}`;
  const loading = loadResult?.key !== requestKey;
  const post = loading ? null : loadResult.post;
  const error = loading ? '' : loadResult.error;

  useEffect(() => {
    let active = true;
    focusedTarget.current = false;
    api.getPostById(id, token)
      .then((result) => {
        if (active) setLoadResult({ key: requestKey, post: result, error: '' });
      })
      .catch((requestError) => {
        if (active) {
          setLoadResult({
            key: requestKey,
            post: null,
            error: requestError.message || 'Could not load this post.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id, requestKey, token]);

  useEffect(() => {
    if (!post || focusedTarget.current || (!commentId && !replyId)) return;
    const target = document.getElementById(
      replyId ? `reply-${replyId}` : `comment-${commentId}`
    );
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      focusedTarget.current = true;
    }
  }, [post, commentId, replyId]);

  return (
    <main className="min-h-screen bg-[#F4F7FE] px-4 py-6">
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        {loading ? (
          <p className="rounded-2xl bg-white py-12 text-center text-sm text-gray-500">
            Loading post…
          </p>
        ) : error ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-sm text-gray-600">{error}</p>
            <button
              type="button"
              onClick={() => navigate('/discover')}
              className="mt-4 text-sm font-semibold text-[#00A3FF] hover:underline"
            >
              Go to Discover
            </button>
          </div>
        ) : post ? (
          <PostCard
            post={post}
            currentUser={user}
            token={token}
            showFullContent
            initialCommentsOpen
            highlightCommentId={commentId}
            highlightReplyId={replyId}
            onUpdate={(patch) =>
              setLoadResult((current) =>
                current?.key === requestKey && current.post
                  ? { ...current, post: { ...current.post, ...patch } }
                  : current
              )
            }
            onDelete={() => navigate('/discover')}
          />
        ) : null}
      </div>
    </main>
  );
}
