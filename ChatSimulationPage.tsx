import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, User, Bot } from 'lucide-react';
import { Message, SkillScores } from '../types';
import { scenarios } from '../data/scenarios';
import ProgressBar from '../components/ProgressBar';
import { sendToGemini } from '../services/gemini';

interface ChatSimulationPageProps {
  scenarioId: string;
  onNavigate: (page: string, data?: unknown) => void;
}

export default function ChatSimulationPage({ scenarioId, onNavigate }: ChatSimulationPageProps) {
  const scenario = scenarios.find((s) => s.id === scenarioId);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [liveSkills, setLiveSkills] = useState<SkillScores>({
    empathy: 50,
    communication: 50,
    conflictHandling: 50,
  });
  const [emotionLevel, setEmotionLevel] = useState(30);
  const [xpGained, setXpGained] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scenario) return;

    let mounted = true;
    const fetchInitial = async () => {
      setIsGenerating(true);
      try {
        const prompt = buildSystemPrompt(true, []);
        const text = await sendToGemini(prompt);
        if (!mounted) return;
        const welcomeMessage: Message = {
          id: '1',
          sender: 'ai',
          text: text || getInitialMessage(scenarioId),
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
      } catch (err) {
        console.error('Failed to fetch initial Gemini message, falling back:', err);
        if (!mounted) return;
        const welcomeMessage: Message = {
          id: '1',
          sender: 'ai',
          text: getInitialMessage(scenarioId),
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
      } finally {
        if (mounted) setIsGenerating(false);
      }
    };

    fetchInitial();

    return () => {
      mounted = false;
    };
  }, [scenario, scenarioId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getInitialMessage = (id: string): string => {
    const greetings: Record<string, string> = {
      'performance-review': "Hi, thanks for meeting with me. I... I heard you wanted to talk about my performance?",
      'resource-negotiation': "I know you're here to discuss resources. I have to tell you upfront, the budget is extremely tight this quarter.",
      'team-conflict': "Look, I don't want to cause problems, but I really think the approach we're taking on this project is wrong.",
    };
    return greetings[id] || "Hello, let's talk.";
  };

  const analyzeResponse = (userMessage: string) => {
    const empathyKeywords = ['understand', 'feel', 'appreciate', 'recognize', 'support'];
    const communicationKeywords = ['clear', 'explain', 'discuss', 'clarify', 'specific'];
    const conflictKeywords = ['together', 'solution', 'compromise', 'work', 'collaborate'];

    const lowerMessage = userMessage.toLowerCase();

    const empathyScore = empathyKeywords.filter((word) => lowerMessage.includes(word)).length * 10;
    const commScore = communicationKeywords.filter((word) => lowerMessage.includes(word)).length * 10;
    const conflictScore = conflictKeywords.filter((word) => lowerMessage.includes(word)).length * 10;

    setLiveSkills((prev) => ({
      empathy: Math.min(Math.max(prev.empathy + empathyScore, 0), 100),
      communication: Math.min(Math.max(prev.communication + commScore, 0), 100),
      conflictHandling: Math.min(Math.max(prev.conflictHandling + conflictScore, 0), 100),
    }));

    const emotionChange = empathyScore > 0 ? 10 : -5;
    setEmotionLevel((prev) => Math.min(Math.max(prev + emotionChange, 0), 100));

    const xpEarned = Math.floor((empathyScore + commScore + conflictScore) / 3) + 5;
    setXpGained((prev) => prev + xpEarned);
  };

  // Build a system prompt instructing Gemini to play the scenario character
  const buildSystemPrompt = (forInitial = false, recentMessages: Message[] = []) => {
    // Guard in case scenario is undefined (component may render before scenario is resolved)
    if (!scenario) return '';

    const persona = `${scenario.character.name}, a ${scenario.character.role}. You are participating in a simulation titled: ${scenario.title}. Difficulty: ${scenario.difficulty}.`;
    const instruction = `Act as the character described. Keep responses brief (1-3 sentences), in-character, and appropriate for a workplace simulation. Use a professional but human tone.`;

    const convo = recentMessages.length
      ? '\nConversation context:\n' + recentMessages.map((m) => `${m.sender === 'user' ? 'User' : scenario.character.name}: ${m.text}`).join('\n')
      : '';

    if (forInitial) {
      return `${persona}\n${instruction}\n${convo}\nProvide a short opening line to start the conversation as ${scenario.character.name}.`;
    }

    return `${persona}\n${instruction}\n${convo}\nRespond as ${scenario.character.name} to the user's last message.`;
  };

  const getFallbackResponse = (_userMessage: string) => {
    return "Sorry, I'm having trouble responding right now. Let's try again.";
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    if (!scenario) {
      console.error('No scenario selected; cannot send message.');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date(),
    };

    // Optimistically add the user's message
    setMessages((prev) => [...prev, userMessage]);
    analyzeResponse(inputValue);
    setInputValue('');
    setMessageCount((prev) => prev + 1);

    // Build a prompt including recent messages for context
    const snapshot = [...messages, userMessage];
    const convoText = snapshot.map((m) => `${m.sender === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join('\n');
    const composedPrompt = `${scenario.title}\n${scenario.character.name} (${scenario.character.role})\n\nConversation:\n${convoText}\nAssistant:`;

    setIsGenerating(true);
    try {
      const aiText = await sendToGemini(composedPrompt);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText || getFallbackResponse(inputValue),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error('Gemini call failed, falling back to local generator:', err);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: getFallbackResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleComplete = () => {
    const result = {
      scenarioId,
      skillScores: liveSkills,
      xpGained,
      mistakes: [],
      newAchievements: [],
    };
    onNavigate('result', result);
  };

  if (!scenario) {
    return <div>Scenario not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => onNavigate('scenarios')}
          className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Scenarios</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-6 flex flex-col h-[calc(100vh-150px)]">
            <div className="mb-4 pb-4 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">{scenario.title}</h2>
              <p className="text-gray-600 text-sm mt-1">Difficulty: {scenario.difficulty}</p>
            </div>

            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-purple-600" />
                    </div>
                  )}
                  <div
                    className={`max-w-md px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p>{message.text}</p>
                  </div>
                  {message.sender === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your response..."
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-600 transition-colors"
                disabled={isGenerating}
              />
              <button
                onClick={handleSend}
                disabled={isGenerating}
                className="px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isGenerating ? '…' : <Send className="w-5 h-5" />}
              </button>
            </div>

            {messageCount >= 4 && (
              <button
                onClick={handleComplete}
                className="mt-4 w-full py-3 bg-green-600 text-white rounded-2xl font-semibold hover:bg-green-700 transition-colors"
              >
                Complete Simulation
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Character</h3>
              <div className="text-center mb-4">
                <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-3xl">👤</span>
                </div>
                <p className="font-bold text-gray-900">{scenario.character.name}</p>
                <p className="text-sm text-gray-600">{scenario.character.role}</p>
              </div>

              <div className="bg-purple-50 rounded-xl p-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Emotion Level</p>
                <ProgressBar value={emotionLevel} max={100} color="bg-purple-500" />
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Live Skills</h3>
              <div className="space-y-4">
                <div>
                  <ProgressBar
                    value={liveSkills.empathy}
                    max={100}
                    label="Empathy"
                    color="bg-pink-500"
                    showPercentage
                  />
                </div>
                <div>
                  <ProgressBar
                    value={liveSkills.communication}
                    max={100}
                    label="Clarity"
                    color="bg-blue-500"
                    showPercentage
                  />
                </div>
                <div>
                  <ProgressBar
                    value={liveSkills.conflictHandling}
                    max={100}
                    label="Conflict Handling"
                    color="bg-green-500"
                    showPercentage
                  />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-3xl shadow-lg p-6 border-2 border-yellow-200">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">XP Gained</p>
                <p className="text-3xl font-bold text-yellow-700">+{xpGained}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
