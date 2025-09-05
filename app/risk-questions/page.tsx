'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  AlertCircle,
  CheckCircle,
  ChevronUp,
  ChevronDown,
  HelpCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface RiskQuestion {
  _id: string;
  question: string;
  category: string;
  weight: number;
  riskFactor: 'low' | 'medium' | 'high';
  visaTypes: string[];
  isActive: boolean;
  order: number;
  helpText?: string;
  metadata?: {
    timesAnswered: number;
    yesCount: number;
    noCount: number;
  };
}

export default function RiskQuestionsPage() {
  const [questions, setQuestions] = useState<RiskQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<RiskQuestion | null>(null);
  const [formData, setFormData] = useState({
    question: '',
    category: 'personal',
    weight: 5,
    riskFactor: 'medium' as const,
    visaTypes: [] as string[],
    helpText: '',
    order: 0
  });

  const categories = [
    { value: 'personal', label: 'Personal Information' },
    { value: 'financial', label: 'Financial Status' },
    { value: 'travel', label: 'Travel History' },
    { value: 'legal', label: 'Legal Background' },
    { value: 'health', label: 'Health Status' },
    { value: 'employment', label: 'Employment' },
    { value: 'other', label: 'Other' }
  ];

  const visaTypeOptions = [
    'tourist', 'business', 'student', 'work',
    'permanent_residence', 'family', 'transit', 'medical', 'other'
  ];

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://localhost:5555/api/v1/admin/risk-questions', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setQuestions(data.data);
      }
    } catch (error) {
      toast.error('Failed to fetch questions');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('access_token');
      const url = editingQuestion
        ? `http://localhost:5555/api/v1/admin/risk-questions/${editingQuestion._id}`
        : 'http://localhost:5555/api/v1/admin/risk-questions';
      
      const response = await fetch(url, {
        method: editingQuestion ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success(editingQuestion ? 'Question updated!' : 'Question created!');
        fetchQuestions();
        resetForm();
      } else {
        toast.error(data.message || 'Operation failed');
      }
    } catch (error) {
      toast.error('Failed to save question');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this question?')) return;
    
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch(`http://localhost:5555/api/v1/admin/risk-questions/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      const data = await response.json();
      if (data.success) {
        toast.success('Question deleted!');
        fetchQuestions();
      }
    } catch (error) {
      toast.error('Failed to delete question');
    }
  };

  const resetForm = () => {
    setFormData({
      question: '',
      category: 'personal',
      weight: 5,
      riskFactor: 'medium',
      visaTypes: [],
      helpText: '',
      order: 0
    });
    setEditingQuestion(null);
    setShowAddForm(false);
  };

  const startEdit = (question: RiskQuestion) => {
    setEditingQuestion(question);
    setFormData({
      question: question.question,
      category: question.category,
      weight: question.weight,
      riskFactor: question.riskFactor,
      visaTypes: question.visaTypes,
      helpText: question.helpText || '',
      order: question.order
    });
    setShowAddForm(true);
  };

  const getRiskColor = (factor: string) => {
    switch (factor) {
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Risk Assessment Questions
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Configure questions for visa application risk assessment
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            Add Question
          </button>
        </div>

        {/* Add/Edit Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8"
            >
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                {editingQuestion ? 'Edit Question' : 'Add New Question'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Question Text *
                  </label>
                  <textarea
                    value={formData.question}
                    onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    rows={3}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Weight (1-10) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Risk Factor *
                    </label>
                    <select
                      value={formData.riskFactor}
                      onChange={(e) => setFormData({ ...formData, riskFactor: e.target.value as any })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Applicable Visa Types (leave empty for all)
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                    {visaTypeOptions.map(type => (
                      <label key={type} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={formData.visaTypes.includes(type)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({ 
                                ...formData, 
                                visaTypes: [...formData.visaTypes, type] 
                              });
                            } else {
                              setFormData({
                                ...formData,
                                visaTypes: formData.visaTypes.filter(t => t !== type)
                              });
                            }
                          }}
                          className="rounded text-blue-600"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300 capitalize">
                          {type.replace('_', ' ')}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Help Text (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.helpText}
                    onChange={(e) => setFormData({ ...formData, helpText: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Additional guidance for applicants"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Save className="h-4 w-4" />
                    {editingQuestion ? 'Update' : 'Save'} Question
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Questions List */}
        <div className="space-y-4">
          {questions.map((question, index) => (
            <motion.div
              key={question._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      Q{index + 1}.
                    </span>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      getRiskColor(question.riskFactor)
                    )}>
                      {question.riskFactor.toUpperCase()} RISK
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 rounded-full text-xs font-medium">
                      Weight: {question.weight}/10
                    </span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300 rounded-full text-xs font-medium">
                      {question.category}
                    </span>
                    {!question.isActive && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 rounded-full text-xs font-medium">
                        INACTIVE
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-2">
                    {question.question}
                  </p>
                  
                  {question.helpText && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <HelpCircle className="h-4 w-4" />
                      {question.helpText}
                    </div>
                  )}

                  {question.visaTypes.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {question.visaTypes.map(type => (
                        <span
                          key={type}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-700 dark:text-gray-300"
                        >
                          {type.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  )}

                  {question.metadata && (
                    <div className="mt-3 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Answered: {question.metadata.timesAnswered} times</span>
                      <span>Yes: {question.metadata.yesCount}</span>
                      <span>No: {question.metadata.noCount}</span>
                      {question.metadata.timesAnswered > 0 && (
                        <span>
                          Yes Rate: {Math.round((question.metadata.yesCount / question.metadata.timesAnswered) * 100)}%
                        </span>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => startEdit(question)}
                    className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"
                  >
                    <Edit className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(question._id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {questions.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              No risk assessment questions configured yet
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add First Question
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}