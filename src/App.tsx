import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { LandingPage } from "./components/LandingPage";
import { RoadmapsHome } from "./components/RoadmapsHome";
import { CategoryPage } from "./components/CategoryPage";
import { RoadmapPage } from "./components/RoadmapPage";
import { DocumentScanner } from "./components/DocumentScanner"; 
import { ChatbotLawyer } from "./components/ChatbotLawyer";
import { Community } from "./components/Community";
import { Profile } from "./components/Profile";
import Login from "./components/Login";
import Signup from "./components/SignUp";
import { FloatingAIButton } from "./components/FloatingAIButton";

type ViewType = 'home' | 'roadmaps' | 'scanner' | 'chatbot' | 'community' | 'profile'| 'login' | 'signUp';
type RoadmapState = 'home' | 'category' | 'roadmap';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [roadmapState, setRoadmapState] = useState<RoadmapState>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedAction, setSelectedAction] = useState<string>('');

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setRoadmapState('category');
  };

  const handleActionSelect = (action: string) => {
    setSelectedAction(action);
    setRoadmapState('roadmap');
  };

  const handleBackToHome = () => {
    setRoadmapState('home');
    setSelectedCategory('');
    setSelectedAction('');
  };

  const handleBackToCategory = () => {
    setRoadmapState('category');
    setSelectedAction('');
  };

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    // Reset roadmap state when switching to roadmaps view
    if (view === 'roadmaps') {
      setRoadmapState('home');
      setSelectedCategory('');
      setSelectedAction('');
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <LandingPage onGetStarted={() => handleViewChange('login')} />;
      case 'roadmaps':
        switch (roadmapState) {
          case 'home':
            return <RoadmapsHome onCategorySelect={handleCategorySelect} />;
          case 'category':
            return (
              <CategoryPage 
                category={selectedCategory}
                onBack={handleBackToHome}
                onActionSelect={handleActionSelect}
              />
            );
          case 'roadmap':
            return (
              <RoadmapPage
                action={selectedAction}
                onBack={handleBackToCategory}
              />
            );
          default:
            return <RoadmapsHome onCategorySelect={handleCategorySelect} />;
        }
      case 'scanner':
        return <DocumentScanner />;
      case 'chatbot':
        return <ChatbotLawyer />;
      case 'community':
        return <Community />;
      case 'profile':
        return <Profile />;
      case 'login':
        return <Login onViewChange={handleViewChange} />;
      case 'signUp':
        return <Signup onViewChange={handleViewChange} />;
      default:
        return <LandingPage onGetStarted={() => handleViewChange('roadmaps')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentView={currentView} onViewChange={handleViewChange} />
      {renderCurrentView()}
      {/* Floating AI Button - show on all views except chatbot */}
      {currentView !== 'chatbot' && (
        <FloatingAIButton onClick={() => handleViewChange('chatbot')} />
      )}
    </div>
  );
}