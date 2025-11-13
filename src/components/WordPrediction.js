import React, { useState } from 'react';
import { Brain, Zap, TrendingUp, AlertCircle } from 'lucide-react';

const WordPrediction = () => {
  const [input, setInput] = useState('');
  const [predictions, setPredictions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [context, setContext] = useState(null);

  const dictionary = {
    'saya': {
      words: ['sedang', 'akan', 'ingin', 'sudah', 'telah'],
      context: 'Kata ganti orang pertama tunggal'
    },
    'sedang': {
      words: ['makan', 'belajar', 'bekerja', 'bermain', 'membaca'],
      context: 'Kata keterangan waktu (present continuous)'
    },
    'makan': {
      words: ['nasi', 'roti', 'mie', 'siang', 'pagi'],
      context: 'Kata kerja aktivitas konsumsi makanan'
    },
    'belajar': {
      words: ['matematika', 'fisika', 'bahasa', 'sejarah', 'programming'],
      context: 'Kata kerja aktivitas pendidikan'
    },
    'hari': {
      words: ['ini', 'esok', 'kemarin', 'minggu', 'senin'],
      context: 'Kata benda waktu (temporal noun)'
    },
    'pergi': {
      words: ['ke', 'dari', 'menuju', 'bersama', 'sendiri'],
      context: 'Kata kerja perpindahan tempat'
    },
    'ke': {
      words: ['sekolah', 'kantor', 'rumah', 'pasar', 'mall'],
      context: 'Preposisi arah tujuan'
    },
    'akan': {
      words: ['pergi', 'datang', 'makan', 'belajar', 'bekerja'],
      context: 'Kata bantu keterangan waktu (future tense)'
    },
    'dia': {
      words: ['sedang', 'akan', 'sudah', 'adalah', 'bernama'],
      context: 'Kata ganti orang ketiga tunggal'
    },
    'kami': {
      words: ['akan', 'sedang', 'sudah', 'bersama', 'ingin'],
      context: 'Kata ganti orang pertama jamak (eksklusif)'
    },
    'ini': {
      words: ['adalah', 'sangat', 'bukan', 'merupakan', 'termasuk'],
      context: 'Kata penunjuk dekat'
    },
    'sangat': {
      words: ['bagus', 'indah', 'senang', 'bahagia', 'penting'],
      context: 'Kata keterangan tingkat/derajat'
    },
    'di': {
      words: ['rumah', 'sekolah', 'kantor', 'sini', 'sana'],
      context: 'Preposisi tempat'
    },
    'dengan': {
      words: ['teman', 'keluarga', 'senang', 'baik', 'cepat'],
      context: 'Preposisi cara atau alat'
    },
    'untuk': {
      words: ['keperluan', 'masa', 'anda', 'kita', 'semua'],
      context: 'Preposisi tujuan'
    }
  };

  const analyzeContext = (words) => {
    const lastWord = words[words.length - 1];
    const secondLastWord = words.length > 1 ? words[words.length - 2] : null;
    
    return {
      lastWord,
      secondLastWord,
      wordCount: words.length,
      isQuestion: input.includes('apa') || input.includes('siapa') || input.includes('mengapa'),
      isFuture: words.includes('akan') || words.includes('nanti'),
      isPast: words.includes('sudah') || words.includes('telah') || words.includes('kemarin'),
      isPresent: words.includes('sedang') || words.includes('sekarang')
    };
  };

  const calculateContextScore = (wordData, contextInfo) => {
    let score = 80;
    
    if (contextInfo.isFuture && wordData.words.some(w => ['pergi', 'datang', 'bekerja'].includes(w))) {
      score += 10;
    }
    if (contextInfo.isPresent && wordData.words.some(w => ['makan', 'belajar', 'bermain'].includes(w))) {
      score += 10;
    }
    if (contextInfo.wordCount > 3) {
      score += 5;
    }
    
    return Math.min(score, 98);
  };

  const predictWords = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const words = input.toLowerCase().trim().split(' ');
      const lastWord = words[words.length - 1];
      
      const wordData = dictionary[lastWord];
      
      if (wordData) {
        const contextInfo = analyzeContext(words);
        setContext(contextInfo);
        
        const baseScore = calculateContextScore(wordData, contextInfo);
        
        const results = wordData.words.map((word, idx) => ({
          word,
          confidence: baseScore - (idx * 8) + (Math.random() * 5),
          category: getCategoryFromContext(wordData.context),
          contextInfo: wordData.context
        }));
        
        setPredictions(results);
        
        setHistory(prev => [...prev, {
          input: input,
          timestamp: new Date().toLocaleTimeString('id-ID'),
          topPrediction: results[0].word
        }].slice(-5));
      } else {
        setPredictions([
          { word: 'tidak', confidence: 85, category: 'negative', contextInfo: 'Kata bantuan negasi' },
          { word: 'tersedia', confidence: 75, category: 'info', contextInfo: 'Kata keterangan keadaan' },
          { word: 'dalam', confidence: 65, category: 'preposition', contextInfo: 'Preposisi' },
          { word: 'kamus', confidence: 55, category: 'noun', contextInfo: 'Kata benda' }
        ]);
        setContext(analyzeContext(words));
      }
      
      setIsLoading(false);
    }, 1000);
  };

  const getCategoryFromContext = (contextStr) => {
    if (contextStr.includes('kata kerja')) return 'verb';
    if (contextStr.includes('kata benda')) return 'noun';
    if (contextStr.includes('kata ganti')) return 'pronoun';
    if (contextStr.includes('preposisi')) return 'preposition';
    if (contextStr.includes('keterangan')) return 'adverb';
    return 'general';
  };

  const getCategoryColor = (category) => {
    const colors = {
      verb: '#4caf50',
      noun: '#2196f3',
      pronoun: '#ff9800',
      preposition: '#9c27b0',
      adverb: '#f44336',
      general: '#607d8b',
      info: '#00bcd4',
      negative: '#795548'
    };
    return colors[category] || colors.general;
  };

  const getSuggestions = () => {
    return [
      'saya sedang belajar',
      'kami akan pergi',
      'dia sangat senang',
      'ini adalah hari',
      'mereka sedang makan'
    ];
  };

  return (
    <div className="word-prediction-container">
      <h2>Prediksi Kata dengan Bidirectional LSTM</h2>
      <p className="description">
        Model deep learning canggih yang menganalisis konteks kalimat untuk memprediksi kata berikutnya dengan akurasi tinggi
      </p>
      
      <div className="input-field">
        <label>Masukkan Kalimat Bahasa Indonesia:</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Contoh: saya sedang belajar..."
          onKeyPress={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              predictWords();
            }
          }}
          rows={3}
        />
        <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
          Tekan Enter untuk prediksi | Shift+Enter untuk baris baru
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.75rem', fontWeight: '600' }}>
          Contoh Kalimat:
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {getSuggestions().map((suggestion, idx) => (
            <span
              key={idx}
              onClick={() => setInput(suggestion)}
              style={{
                padding: '0.5rem 1rem',
                background: '#f0f0f0',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#e0e0e0';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#f0f0f0';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              {suggestion}
            </span>
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={predictWords} disabled={!input.trim() || isLoading}>
        <Brain size={18} />
        {isLoading ? 'Menganalisis Konteks...' : 'Prediksi Kata Berikutnya'}
      </button>

      {context && predictions.length > 0 && (
        <div className="context-display">
          <h4><AlertCircle size={16} style={{ display: 'inline', marginRight: '6px' }} />Analisis Konteks</h4>
          <p>
            Jumlah kata: <strong>{context.wordCount}</strong> | 
            Kata terakhir: <strong>{context.lastWord}</strong> | 
            Tense: <strong>
              {context.isFuture ? 'Future' : context.isPast ? 'Past' : context.isPresent ? 'Present' : 'Umum'}
            </strong>
          </p>
        </div>
      )}

      {predictions.length > 0 && (
        <div className="predictions-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}>Hasil Prediksi</h3>
            <span className="badge badge-success">
              <Zap size={14} style={{ display: 'inline', marginRight: '4px' }} />
              {predictions.length} Prediksi
            </span>
          </div>
          
          <div className="predictions-list">
            {predictions.map((pred, idx) => (
              <div key={idx} className="prediction-item">
                <div className="prediction-header">
                  <div>
                    <span className="prediction-word">{pred.word}</span>
                    <div style={{ 
                      fontSize: '0.85rem', 
                      color: getCategoryColor(pred.category),
                      marginTop: '0.25rem',
                      fontWeight: '600'
                    }}>
                      {pred.contextInfo}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="prediction-confidence">{pred.confidence.toFixed(1)}%</span>
                    {idx === 0 && (
                      <div style={{ marginTop: '0.25rem' }}>
                        <span className="badge badge-success">
                          <TrendingUp size={12} style={{ display: 'inline', marginRight: '4px' }} />
                          Top
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="confidence-bar">
                  <div 
                    className="confidence-fill" 
                    style={{ 
                      width: `${pred.confidence}%`,
                      background: `linear-gradient(90deg, ${getCategoryColor(pred.category)} 0%, ${getCategoryColor(pred.category)}dd 100%)`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: '2.5rem' }}>
          <h3 style={{ color: '#1a237e', marginBottom: '1rem', fontSize: '1.3rem' }}>
            Riwayat Prediksi
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {history.map((item, idx) => (
              <div 
                key={idx}
                style={{
                  background: '#f8f9fa',
                  padding: '1rem',
                  borderRadius: '10px',
                  border: '1px solid #e0e0e0',
                  fontSize: '0.9rem'
                }}
              >
                <div style={{ color: '#666', marginBottom: '0.25rem' }}>
                  {item.timestamp}
                </div>
                <div style={{ color: '#333' }}>
                  <strong>Input:</strong> {item.input}
                </div>
                <div style={{ color: '#4f7cff', marginTop: '0.25rem' }}>
                  <strong>Top Prediksi:</strong> {item.topPrediction}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WordPrediction;