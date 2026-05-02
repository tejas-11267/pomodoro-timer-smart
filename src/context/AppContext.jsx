import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext(null);

const loadState = () => {
  try {
    const saved = localStorage.getItem('focusflow-state');
    if (saved) return JSON.parse(saved);
  } catch (e) { /* ignore */ }
  return null;
};

const defaultState = {
  user: null, // { email, username }
  isAuthenticated: false,
  currentPage: 'auth',
  
  // Timer
  timerConfig: null, // { name, focusTime, breakTime, color }
  timerState: 'idle', // idle, focus, break, paused
  timeRemaining: 0,
  currentPhase: 'focus', // focus, break
  sessionsCompleted: 0,
  totalFocusTime: 0, // in seconds today
  sessionLog: [], // [{ date, duration, preset }]
  
  // Settings
  environment: 'rainy',
  soundEnabled: true,
  
  // Social
  friends: [
    { username: 'Alex_Dev', status: 'focusing', avatar: '🧑‍💻' },
    { username: 'Sara_Study', status: 'on break', avatar: '👩‍🎓' },
    { username: 'Mike_Fit', status: 'offline', avatar: '🏋️' },
  ],
  groupSession: null,
  chatMessages: [],
  
  // Custom presets
  customPresets: [],
  
  // Focus lock
  focusLocked: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        currentPage: 'dashboard',
      };
    case 'LOGOUT':
      return { ...defaultState };
    case 'SET_PAGE':
      if (state.focusLocked && action.payload !== 'timer') return state;
      return { ...state, currentPage: action.payload };
    case 'SET_TIMER_CONFIG':
      return {
        ...state,
        timerConfig: action.payload,
        timeRemaining: action.payload.focusTime,
        currentPhase: 'focus',
        timerState: 'idle',
      };
    case 'START_TIMER':
      return {
        ...state,
        timerState: 'focus',
        focusLocked: true,
      };
    case 'PAUSE_TIMER':
      return { ...state, timerState: 'paused' };
    case 'RESUME_TIMER':
      return {
        ...state,
        timerState: state.currentPhase,
        focusLocked: state.currentPhase === 'focus',
      };
    case 'TICK':
      if (state.timeRemaining <= 1) {
        if (state.currentPhase === 'focus') {
          return {
            ...state,
            currentPhase: 'break',
            timerState: 'break',
            timeRemaining: state.timerConfig.breakTime,
            sessionsCompleted: state.sessionsCompleted + 1,
            totalFocusTime: state.totalFocusTime + state.timerConfig.focusTime,
            focusLocked: false,
            sessionLog: [
              ...state.sessionLog,
              { date: new Date().toISOString(), duration: state.timerConfig.focusTime, preset: state.timerConfig.name },
            ],
          };
        } else {
          return {
            ...state,
            currentPhase: 'focus',
            timerState: 'focus',
            timeRemaining: state.timerConfig.focusTime,
            focusLocked: true,
          };
        }
      }
      return {
        ...state,
        timeRemaining: state.timeRemaining - 1,
        totalFocusTime: state.currentPhase === 'focus' ? state.totalFocusTime + 1 : state.totalFocusTime,
      };
    case 'RESET_TIMER':
      return {
        ...state,
        timerState: 'idle',
        timeRemaining: state.timerConfig ? state.timerConfig.focusTime : 0,
        currentPhase: 'focus',
        focusLocked: false,
      };
    case 'SET_ENVIRONMENT':
      return { ...state, environment: action.payload };
    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled };
    case 'ADD_FRIEND':
      return {
        ...state,
        friends: [...state.friends, { username: action.payload, status: 'online', avatar: '👤' }],
      };
    case 'START_GROUP_SESSION':
      return {
        ...state,
        groupSession: {
          active: true,
          members: [
            { username: state.user.username, status: 'focusing', avatar: '😊' },
            { username: 'Alex_Dev', status: 'focusing', avatar: '🧑‍💻' },
            { username: 'Sara_Study', status: 'focusing', avatar: '👩‍🎓' },
          ],
        },
      };
    case 'END_GROUP_SESSION':
      return { ...state, groupSession: null, chatMessages: [] };
    case 'ADD_CHAT_MESSAGE':
      return {
        ...state,
        chatMessages: [...state.chatMessages, action.payload],
      };
    case 'SAVE_CUSTOM_PRESET':
      return {
        ...state,
        customPresets: [...state.customPresets, action.payload],
      };
    case 'RESET_DAILY_STATS':
      return { ...state, sessionsCompleted: 0, totalFocusTime: 0, sessionLog: [] };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const savedState = loadState();
  const [state, dispatch] = useReducer(reducer, savedState || defaultState);

  useEffect(() => {
    const toSave = { ...state, timerState: 'idle', focusLocked: false };
    localStorage.setItem('focusflow-state', JSON.stringify(toSave));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
