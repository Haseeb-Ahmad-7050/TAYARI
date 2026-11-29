import React, { useEffect, useState, useCallback, useMemo, useReducer, Suspense, lazy } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";
import SignIn from "./components/SignIn.jsx";
import SignUp from "./components/SignUp.jsx";
import { AuthProvider, useAuth } from "./contexts/AuthContext.jsx";
import { LanguageProvider } from "./contexts/LanguageContext.jsx";
import { saveSessionResult } from "./services/api.js";
import { addBreadcrumb, captureException, setUser as setErrorUser } from "./services/errorReporting.js";

const Dashboard = lazy(() => import("./components/Dashboard.jsx"));
const Practice = lazy(() => import("./components/Practice.jsx"));
const MCQPracticeSession = lazy(() => import("./components/MCQPracticeSession.jsx"));
const PracticeResults = lazy(() => import("./components/PracticeResults.jsx"));
const Performance = lazy(() => import("./components/Performance.jsx"));
const MockTest = lazy(() => import("./components/MockTest.jsx"));
const PastPaperViewer = lazy(() => import("./components/PastPaperViewer.jsx"));
const PastPaperTest = lazy(() => import("./components/PastPaperTest.jsx"));
const Profile = lazy(() => import("./components/Profile.jsx"));

const SPLASH_DURATION_MS = 1500;

const PageSkeleton = () => (
  <div className="page-skeleton">
    <div className="skeleton skeleton--title" />
    <div className="skeleton skeleton--text" />
    <div className="skeleton skeleton--text" style={{ width: "60%" }} />
    <div className="skeleton skeleton--card" />
    <div className="skeleton skeleton--card" />
    <div className="skeleton skeleton--card" />
  </div>
);

const LazyPage = ({ component: Component, ...props }) => (
  <Suspense fallback={<PageSkeleton />}>
    <Component {...props} />
  </Suspense>
);

class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    captureException(error, { componentStack: info?.componentStack });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback" style={{ padding: "40px", textAlign: "center" }}>
          <h2>Something went wrong</h2>
          <p style={{ color: "var(--color-muted)", marginBottom: "16px" }}>{this.state.error?.message}</p>
          <button className="btn btn--primary" onClick={() => this.setState({ hasError: false, error: null })}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const initialPracticeFlow = null;

function practiceFlowReducer(state, action) {
  switch (action.type) {
    case "START_SESSION":
      return { stage: "session", settings: action.payload };
    case "COMPLETE_SESSION":
      return state ? { ...state, stage: "results", results: action.payload } : null;
    case "RETRY_SESSION":
      return state ? { ...state, stage: "session", results: undefined } : null;
    case "NEW_SESSION":
      return { stage: "config" };
    case "CLEAR":
      return null;
    default:
      return state;
  }
}

function AppContent() {
  const { user, isAuthenticated, loading: authLoading, logout } = useAuth();
  const [showSplash, setShowSplash] = useState(true);
  const [authView, setAuthView] = useState("signin");
  const [page, setPage] = useState("Dashboard");
  const [practiceFlow, practiceFlowDispatch] = useReducer(practiceFlowReducer, initialPracticeFlow);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setErrorUser(user);
  }, [user]);

  const handleNavigate = useCallback((targetPage) => {
    if (targetPage === "Practice" && practiceFlow?.stage === "session") {
      return;
    }
    addBreadcrumb("navigation", `Navigated to ${targetPage}`);
    setPage(targetPage);
    if (targetPage !== "Practice") {
      practiceFlowDispatch({ type: "CLEAR" });
    }
  }, [practiceFlow]);

  const handleCompleteSession = useCallback((results) => {
    const settings = practiceFlow?.settings;
    practiceFlowDispatch({ type: "COMPLETE_SESSION", payload: results });
    saveSessionResult({
      date: new Date().toISOString(),
      settings,
      totalQuestions: results.length,
      correctCount: results.filter((r) => r.isCorrect).length,
    }).catch((err) => captureException(err, { source: "saveSessionResult" }));
  }, [practiceFlow]);

  const handleLogout = useCallback(async () => {
    addBreadcrumb("auth", "User signed out");
    await logout();
    setPage("Dashboard");
    setAuthView("signin");
  }, [logout]);

  const renderPracticeFlow = useCallback(() => {
    if (!practiceFlow) {
      return <LazyPage component={Practice} onNavigate={handleNavigate} onStart={(s) => practiceFlowDispatch({ type: "START_SESSION", payload: s })} />;
    }

    switch (practiceFlow.stage) {
      case "config":
        return <LazyPage component={Practice} onNavigate={handleNavigate} onStart={(s) => practiceFlowDispatch({ type: "START_SESSION", payload: s })} />;
      case "session":
        return (
          <LazyPage
            component={MCQPracticeSession}
            onNavigate={handleNavigate}
            onComplete={handleCompleteSession}
            onBack={() => practiceFlowDispatch({ type: "NEW_SESSION" })}
            settings={practiceFlow.settings}
          />
        );
      case "results":
        return (
          <LazyPage
            component={PracticeResults}
            onNavigate={handleNavigate}
            results={practiceFlow.results}
            settings={practiceFlow.settings}
            onRetry={() => practiceFlowDispatch({ type: "RETRY_SESSION" })}
            onNewSession={() => practiceFlowDispatch({ type: "NEW_SESSION" })}
          />
        );
      default:
        return <LazyPage component={Practice} onNavigate={handleNavigate} onStart={(s) => practiceFlowDispatch({ type: "START_SESSION", payload: s })} />;
    }
  }, [practiceFlow, handleNavigate, handleCompleteSession]);

  const renderPage = useMemo(() => {
    if (page === "Practice") {
      return renderPracticeFlow();
    }
    const pageComponents = {
      Dashboard,
      Performance,
      MockTest,
      PastPaperViewer,
      PastPaperTest,
      Profile,
    };
    const Component = pageComponents[page];
    return Component ? <LazyPage component={Component} onNavigate={handleNavigate} onLogout={handleLogout} /> : null;
  }, [page, renderPracticeFlow, handleNavigate, handleLogout]);

  if (showSplash || authLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return authView === "signin" ? (
      <SignIn
        onSignedIn={() => addBreadcrumb("auth", "User signed in")}
        onGoToSignUp={() => setAuthView("signup")}
      />
    ) : (
      <SignUp
        onSignedUp={() => setAuthView("signin")}
        onGoToSignIn={() => setAuthView("signin")}
      />
    );
  }

  return (
    <ErrorBoundary>
      {renderPage}
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}
