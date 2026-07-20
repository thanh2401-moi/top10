import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, ArrowRight, RotateCcw, BookOpen, AlertTriangle } from 'lucide-react';

// Dữ liệu mẫu thay thế cho việc đọc file tài liệu
const mockQuestions = [
  {
    id: 1,
    question: "Trên đường tròn cung có số đo 1 rad là?",
    options: [
      "A. Cung có độ dài bằng 1.",
      "B. Cung tương ứng với góc ở tâm 60º.",
      "C. Cung có độ dài bằng đường kính",
      "D. Cung có độ dài bằng nửa đường kính"
    ],
    correctAnswer: 3, // Index 3 is 'D'
    explanation: "Định nghĩa radian: 1 radian là số đo của một cung có độ dài bằng bán kính (nửa đường kính) của đường tròn chứa cung đó.",
    category: "Nhận biết"
  },
  {
    id: 2,
    question: "Hiện tượng di truyền liên kết xảy ra khi",
    options: [
      "A. bố mẹ thuần chủng và khác nhau bởi hai cặp tính trạng tương phản.",
      "B. không có hiện tượng tương tác gen và di truyền liên kết với giới tính.",
      "C. các cặp gen quy định các cặp tính trạng cùng nằm trên một cặp NST tương đồng.",
      "D. các gen nằm trên các cặp NST đồng dạng khác nhau."
    ],
    correctAnswer: 2, // Index 2 is 'C'
    explanation: "Di truyền liên kết xảy ra khi các gen quy định các tính trạng khác nhau cùng nằm trên một nhiễm sắc thể và phân li cùng nhau trong quá trình giảm phân.",
    category: "Thông hiểu"
  },
  {
    id: 3,
    question: "Tập nghiệm của phương trình log₂(x - 1) = 3 là",
    options: [
      "A. {9}",
      "B. {8}",
      "C. {7}",
      "D. {10}"
    ],
    correctAnswer: 0, // Index 0 is 'A'
    explanation: "log₂(x - 1) = 3 <=> x - 1 = 2³ <=> x - 1 = 8 <=> x = 9.",
    category: "Vận dụng"
  }
];

const QuestionSlide = ({ questionData, onAnswer, userSelected, isReviewMode }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);

  // Reset state khi đổi câu hỏi
  useEffect(() => {
    setSelectedOption(userSelected !== undefined ? userSelected : null);
    setShowResult(userSelected !== undefined);
  }, [questionData.id, userSelected]);

  const handleOptionClick = (index) => {
    if (showResult && !isReviewMode) return; // Ngăn chọn lại nếu đã trả lời (trừ khi ở chế độ ôn tập và muốn làm lại)
    
    setSelectedOption(index);
    setShowResult(true);
    
    // Báo kết quả về component cha
    const isCorrect = index === questionData.correctAnswer;
    onAnswer(questionData.id, index, isCorrect);
  };

  const getOptionStyle = (index) => {
    if (!showResult) {
      return "border-gray-200 hover:bg-blue-50 cursor-pointer";
    }
    
    if (index === questionData.correctAnswer) {
      return "border-green-500 bg-green-50 text-green-700"; // Đáp án đúng luôn hiện màu xanh
    }
    
    if (index === selectedOption && index !== questionData.correctAnswer) {
      return "border-red-500 bg-red-50 text-red-700"; // Đáp án sai user chọn
    }
    
    return "border-gray-200 opacity-50 cursor-not-allowed"; // Các đáp án khác
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 animate-fade-in w-full max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800">Câu {questionData.id}</h2>
        {questionData.category && (
          <span className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-sm">
            {questionData.category}
          </span>
        )}
      </div>

      <div className="mb-8">
        <p className="text-lg text-gray-800 leading-relaxed font-medium">
          {questionData.question}
        </p>
      </div>

      <div className="space-y-4">
        {questionData.options.map((option, index) => (
          <div
            key={index}
            onClick={() => handleOptionClick(index)}
            className={`p-4 rounded-lg border-2 transition-all duration-300 flex items-center ${getOptionStyle(index)}`}
          >
            <div className="flex-shrink-0 mr-4">
               {/* Custom Radio Button */}
               <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                  ${showResult && index === questionData.correctAnswer ? 'border-green-500 bg-green-500' : 
                    showResult && index === selectedOption ? 'border-red-500 bg-red-500' : 
                    'border-gray-300'}
               `}>
                 {showResult && index === questionData.correctAnswer && <div className="w-2 h-2 bg-white rounded-full"></div>}
                 {showResult && index === selectedOption && index !== questionData.correctAnswer && <div className="w-2 h-2 bg-white rounded-full"></div>}
               </div>
            </div>
            <span className="text-base">{option}</span>
          </div>
        ))}
      </div>

      {/* Thông báo kết quả */}
      {showResult && (
        <div className={`mt-8 p-4 rounded-lg border flex flex-col md:flex-row items-start md:items-center justify-between animate-slide-up
          ${selectedOption === questionData.correctAnswer ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}
        `}>
          <div className="flex items-center mb-2 md:mb-0">
            {selectedOption === questionData.correctAnswer ? (
              <CheckCircle className="w-6 h-6 text-green-600 mr-2 flex-shrink-0" />
            ) : (
              <XCircle className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" />
            )}
            <span className={`font-semibold ${selectedOption === questionData.correctAnswer ? 'text-green-700' : 'text-red-700'}`}>
              {selectedOption === questionData.correctAnswer ? 'Bạn đã chọn đúng!' : 'Bạn đã chọn sai!'} 
              <span className="mx-2 text-gray-400 font-normal">|</span> 
              Đáp án đúng: {String.fromCharCode(65 + questionData.correctAnswer)}
            </span>
          </div>
          
          {questionData.explanation && (
            <button 
              className="text-sm px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors shadow-sm"
              onClick={() => alert(`Lời giải:\n${questionData.explanation}`)}
            >
              Xem lời giải »
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('learn'); // 'learn' or 'review'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { questionId: { selectedOption, isCorrect } }
  const [incorrectQuestions, setIncorrectQuestions] = useState([]);
  
  // Các state cho tab ôn tập
  const [reviewIndex, setReviewIndex] = useState(0);

  const handleAnswer = (questionId, selectedOption, isCorrect) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: { selectedOption, isCorrect }
    }));

    if (!isCorrect) {
      setIncorrectQuestions(prev => {
        if (!prev.includes(questionId)) {
          return [...prev, questionId];
        }
        return prev;
      });
    } else {
      // Nếu làm đúng ở chế độ review, có thể muốn bỏ khỏi list sai
      setIncorrectQuestions(prev => prev.filter(id => id !== questionId));
    }
  };

  const handleNext = () => {
    if (activeTab === 'learn' && currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (activeTab === 'review' && reviewIndex < incorrectQuestions.length - 1) {
      setReviewIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (activeTab === 'learn' && currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (activeTab === 'review' && reviewIndex > 0) {
      setReviewIndex(prev => prev - 1);
    }
  };

  const restartReview = () => {
    setReviewIndex(0);
    // Reset answers for incorrect questions to try again
    const newUserAnswers = { ...userAnswers };
    incorrectQuestions.forEach(id => {
      delete newUserAnswers[id];
    });
    setUserAnswers(newUserAnswers);
  };

  const currentQuestion = activeTab === 'learn' 
    ? mockQuestions[currentQuestionIndex]
    : mockQuestions.find(q => q.id === incorrectQuestions[reviewIndex]);

  const hasAnsweredCurrent = currentQuestion && userAnswers[currentQuestion.id] !== undefined;
  
  const completedLearnCount = Object.keys(userAnswers).filter(id => mockQuestions.find(q => q.id === parseInt(id))).length;
  const progressPercentage = (completedLearnCount / mockQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Header & Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-blue-600">
            <BookOpen className="w-6 h-6" />
            <h1 className="text-xl font-bold tracking-tight">Học Tập Online</h1>
          </div>
          
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('learn')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'learn' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Bài Học Mới
            </button>
            <button
              onClick={() => setActiveTab('review')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
                activeTab === 'review' 
                  ? 'bg-amber-100 text-amber-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Ôn Tập Câu Sai
              {incorrectQuestions.length > 0 && (
                <span className="ml-2 bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {incorrectQuestions.length}
                </span>
              )}
            </button>
          </div>
        </div>
        
        {/* Progress Bar for Learn Tab */}
        {activeTab === 'learn' && (
          <div className="h-1 bg-gray-200 w-full">
            <div 
              className="h-full bg-blue-500 transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 flex flex-col items-center min-h-[calc(100vh-4rem)]">
        
        {/* Nội dung Tab Bài Học */}
        {activeTab === 'learn' && currentQuestion && (
          <div className="w-full flex flex-col items-center">
            <div className="mb-4 text-sm text-gray-500 font-medium w-full max-w-4xl flex justify-between">
              <span>Tiến độ: {completedLearnCount}/{mockQuestions.length}</span>
              <span>Câu {currentQuestionIndex + 1} / {mockQuestions.length}</span>
            </div>
            
            <QuestionSlide 
              key={`learn-${currentQuestion.id}`} // Key quan trọng để reset component khi đổi câu hỏi
              questionData={currentQuestion} 
              onAnswer={handleAnswer}
              userSelected={userAnswers[currentQuestion.id]?.selectedOption}
              isReviewMode={false}
            />
            
            {/* Điều hướng bài học */}
            <div className="mt-8 flex justify-between w-full max-w-4xl">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center
                  ${currentQuestionIndex === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 shadow-sm'}`}
              >
                Câu trước
              </button>
              
              <button
                onClick={handleNext}
                disabled={!hasAnsweredCurrent || currentQuestionIndex === mockQuestions.length - 1}
                className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center
                  ${!hasAnsweredCurrent || currentQuestionIndex === mockQuestions.length - 1 
                    ? 'bg-blue-300 text-white cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'}`}
              >
                Câu tiếp theo
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Nội dung Tab Ôn Tập */}
        {activeTab === 'review' && (
          <div className="w-full flex flex-col items-center">
            {incorrectQuestions.length === 0 ? (
              <div className="text-center mt-20 p-8 bg-white rounded-xl shadow-sm border border-gray-100 max-w-md">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Tuyệt vời!</h2>
                <p className="text-gray-600">Bạn chưa có câu hỏi nào trả lời sai. Hãy tiếp tục học bài mới nhé.</p>
                <button 
                  onClick={() => setActiveTab('learn')}
                  className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Quay lại Bài Học
                </button>
              </div>
            ) : currentQuestion ? (
              <>
                <div className="mb-4 w-full max-w-4xl flex justify-between items-center">
                   <div className="text-sm text-amber-600 font-medium bg-amber-50 px-3 py-1 rounded-md border border-amber-200">
                     Chế độ ôn tập
                   </div>
                   <span className="text-sm text-gray-500 font-medium">Câu {reviewIndex + 1} / {incorrectQuestions.length}</span>
                </div>

                <QuestionSlide 
                  key={`review-${currentQuestion.id}-${userAnswers[currentQuestion.id] ? 'answered' : 'fresh'}`}
                  questionData={currentQuestion} 
                  onAnswer={handleAnswer}
                  userSelected={userAnswers[currentQuestion.id]?.selectedOption}
                  isReviewMode={true}
                />

                {/* Điều hướng ôn tập */}
                <div className="mt-8 flex justify-between items-center w-full max-w-4xl">
                  <button
                    onClick={handlePrev}
                    disabled={reviewIndex === 0}
                    className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center
                      ${reviewIndex === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 shadow-sm'}`}
                  >
                    Câu trước
                  </button>

                  <div className="flex space-x-4">
                    <button
                      onClick={restartReview}
                      className="px-6 py-2.5 rounded-lg font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 transition-colors flex items-center shadow-sm"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Làm lại từ đầu
                    </button>
                    
                    <button
                      onClick={handleNext}
                      disabled={!hasAnsweredCurrent || reviewIndex === incorrectQuestions.length - 1}
                      className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center
                        ${!hasAnsweredCurrent || reviewIndex === incorrectQuestions.length - 1 
                          ? 'bg-amber-200 text-amber-500 cursor-not-allowed' 
                          : 'bg-amber-500 text-white hover:bg-amber-600 shadow-md'}`}
                    >
                      Câu tiếp theo
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
               <div className="text-center mt-20">Có lỗi xảy ra khi tải câu hỏi ôn tập.</div>
            )}
          </div>
        )}
      </main>

      {/* Global Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out;
        }
        .animate-slide-up {
          animation: slideUp 0.3s ease-out forwards;
        }
      `}} />
    </div>
  );
}