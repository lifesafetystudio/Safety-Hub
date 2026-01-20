
import React, { useState } from 'react';
import { UserFeedback } from '../types';
import { Star, Send, User } from 'lucide-react';

const CommentsSection: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<UserFeedback[]>([
    {
      id: '1',
      username: 'SafetyOfficer_John',
      comment: 'Excellent resource for quick staff briefings. The near-miss scenarios are very relatable.',
      rating: 5,
      date: '2 hours ago'
    }
  ]);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newFeedback: UserFeedback = {
      id: Date.now().toString(),
      username: name,
      comment: comment,
      rating: rating,
      date: 'Just now'
    };

    setFeedbacks([newFeedback, ...feedbacks]);
    setName('');
    setComment('');
    setRating(5);
  };

  return (
    <section className="mt-16 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-xl font-bold text-slate-900">Community Feedback</h3>
        <p className="text-sm text-slate-500">Share your safety experiences and rate the app.</p>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Display Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Safety Enthusiast"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className="p-1 focus:outline-none"
                  >
                    <Star className={`w-6 h-6 ${s <= rating ? 'fill-red-500 text-red-500' : 'text-slate-300'}`} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Comment</label>
              <textarea 
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What did you learn today?"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all resize-none"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-100"
            >
              <Send className="w-4 h-4" />
              Post Feedback
            </button>
          </form>
        </div>

        {/* List */}
        <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
          {feedbacks.map((f) => (
            <div key={f.id} className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="bg-white p-2 rounded-full h-fit shadow-sm border border-slate-200 text-slate-400">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-800 text-sm">{f.username}</h4>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest">{f.date}</span>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < f.rating ? 'fill-red-500 text-red-500' : 'text-slate-300'}`} />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{f.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommentsSection;
