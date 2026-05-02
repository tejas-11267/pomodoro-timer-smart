import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import { FiUserPlus, FiUsers, FiSend, FiX } from 'react-icons/fi';

export default function SocialPage() {
  const { state, dispatch } = useApp();
  const { playClick, playChime } = useSound();
  const [friendInput, setFriendInput] = useState('');
  const [chatInput, setChatInput] = useState('');

  const addFriend = () => {
    if (!friendInput.trim()) return;
    playClick();
    dispatch({ type: 'ADD_FRIEND', payload: friendInput.trim() });
    setFriendInput('');
  };

  const sendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    dispatch({ type: 'ADD_CHAT_MESSAGE', payload: { user: state.user.username, text: chatInput, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) } });
    setChatInput('');
    // Simulate reply after delay
    setTimeout(() => {
      const replies = ["Nice! Keep going 💪", "Almost there!", "Let's crush it! 🔥", "Great session!", "Stay focused 🎯"];
      dispatch({ type: 'ADD_CHAT_MESSAGE', payload: { user: 'Alex_Dev', text: replies[Math.floor(Math.random()*replies.length)], time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) } });
    }, 1500 + Math.random() * 2000);
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 relative z-10">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-4xl mx-auto">
        <h1 className="font-display text-3xl font-bold text-warm-200 mb-2">Social Hub</h1>
        <p className="text-warm-500 mb-8">Study together, achieve more</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Friends List */}
          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-semibold text-warm-200 mb-4 flex items-center gap-2"><FiUsers size={18}/> Friends</h2>
            <div className="flex gap-2 mb-4">
              <input value={friendInput} onChange={e => setFriendInput(e.target.value)} placeholder="Add friend by username" className="input-glass flex-1" id="friend-input"
                onKeyDown={e => e.key==='Enter' && addFriend()} />
              <button onClick={addFriend} className="btn-primary px-3" id="add-friend"><FiUserPlus size={16}/></button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {state.friends.map((f,i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass">
                  <span className="text-xl">{f.avatar}</span>
                  <div className="flex-1">
                    <p className="text-warm-200 text-sm font-medium">{f.username}</p>
                    <p className="text-warm-600 text-xs">{f.status}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${f.status==='focusing'?'bg-green-400':f.status==='on break'?'bg-yellow-400':'bg-warm-700'}`}/>
                </div>
              ))}
            </div>
            {!state.groupSession && (
              <button onClick={() => {playChime(); dispatch({type:'START_GROUP_SESSION'});}} className="btn-primary w-full mt-4" id="start-group">
                Start Group Session
              </button>
            )}
          </div>

          {/* Group Session */}
          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-semibold text-warm-200 mb-4">
              {state.groupSession ? '🟢 Live Session' : 'Group Session'}
            </h2>
            {state.groupSession ? (
              <div>
                <div className="space-y-2 mb-4">
                  {state.groupSession.members.map((m,i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-warm-300/5">
                      <span>{m.avatar}</span>
                      <span className="text-warm-200 text-sm flex-1">{m.username}</span>
                      <span className="text-xs text-warm-500">{m.status}</span>
                    </div>
                  ))}
                </div>
                {/* Chat */}
                <div className="border-t border-warm-300/10 pt-4">
                  <div className="h-40 overflow-y-auto mb-3 space-y-2">
                    {state.chatMessages.length === 0 && <p className="text-warm-600 text-xs text-center">Chat is active during breaks</p>}
                    {state.chatMessages.map((msg,i) => (
                      <div key={i} className={`text-sm ${msg.user===state.user.username?'text-right':''}`}>
                        <span className="text-warm-500 text-xs">{msg.user} </span>
                        <span className="text-warm-300">{msg.text}</span>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={sendChat} className="flex gap-2">
                    <input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder={state.focusLocked?"Chat disabled during focus":"Type a message..."} disabled={state.focusLocked} className="input-glass flex-1 text-sm" id="chat-input"/>
                    <button type="submit" disabled={state.focusLocked} className="btn-primary px-3" id="send-chat"><FiSend size={14}/></button>
                  </form>
                </div>
                <button onClick={() => dispatch({type:'END_GROUP_SESSION'})} className="w-full mt-3 text-warm-600 text-xs hover:text-warm-400 flex items-center justify-center gap-1"><FiX size={12}/> End Session</button>
              </div>
            ) : (
              <div className="text-center py-8">
                <span className="text-4xl block mb-3">👥</span>
                <p className="text-warm-500 text-sm">Start a group session to study with friends</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
