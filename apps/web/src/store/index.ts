import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    kycStatus: string;
    primaryUpi: string;
  } | null;
}

const initialAuthState: AuthState = {
  isAuthenticated: true, // Logged in by default for demonstration
  user: {
    id: 'usr_88392104921',
    fullName: 'Krish Sharma',
    email: 'krish@payflow.ai',
    phone: '+91 9876543210',
    kycStatus: 'VERIFIED',
    primaryUpi: 'krish@payflow',
  },
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    setAuth: (state, action: PayloadAction<{ user: AuthState['user'] }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
  },
});

interface WalletState {
  balance: number;
  rewardCoins: number;
  showBalance: boolean;
}

const initialWalletState: WalletState = {
  balance: 24500.50,
  rewardCoins: 480,
  showBalance: true,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState: initialWalletState,
  reducers: {
    toggleShowBalance: (state) => {
      state.showBalance = !state.showBalance;
    },
    updateBalance: (state, action: PayloadAction<number>) => {
      state.balance = action.payload;
    },
    addCoins: (state, action: PayloadAction<number>) => {
      state.rewardCoins += action.payload;
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export const { toggleShowBalance, updateBalance, addCoins } = walletSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    wallet: walletSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
