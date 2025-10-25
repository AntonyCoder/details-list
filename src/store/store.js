import { configureStore } from '@reduxjs/toolkit';
import { createEpicMiddleware } from 'redux-observable';
import { rootEpic } from './epics/index';
import serviceReducer from './slices/serviceSlice';

const epicMiddleware = createEpicMiddleware();

const store = configureStore({
  reducer: {
    services: serviceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'services/*'],
      },
    }).concat(epicMiddleware),
});

epicMiddleware.run(rootEpic);

export default store;