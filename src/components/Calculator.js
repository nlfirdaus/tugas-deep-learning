import React, { useState } from 'react';
import { Calculator as CalcIcon, Info, RotateCcw } from 'lucide-react';

const Calculator = () => {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('basic');

  const toBinary = (num) => {
    if (num >= 0) {
      return num.toString(2).padStart(8, '0');
    }
    return (num >>> 0).toString(2).slice(-8);
  };

  const toHex = (num) => {
    if (num >= 0) {
      return '0x' + num.toString(16).toUpperCase().padStart(2, '0');
    }
    return '0x' + (num >>> 0).toString(16).toUpperCase().slice(-2);
  };

  const calculate = () => {
    const a = parseInt(input1) || 0;
    const b = parseInt(input2) || 0;
    
    setResults({
      and: a & b,
      or: a | b,
      xor: a ^ b,
      not_a: ~a,
      not_b: ~b,
      nand: ~(a & b),
      nor: ~(a | b),
      xnor: ~(a ^ b),
      left_shift: a << 1,
      right_shift: a >> 1,
      binary_a: toBinary(a),
      binary_b: toBinary(b),
      binary_and: toBinary(a & b),
      binary_or: toBinary(a | b),
      binary_xor: toBinary(a ^ b),
      hex_a: toHex(a),
      hex_b: toHex(b),
      hex_result: toHex(a & b)
    });
  };

  const reset = () => {
    setInput1('');
    setInput2('');
    setResults(null);
  };

  const operatorInfo = {
    and: 'Menghasilkan 1 jika kedua bit adalah 1',
    or: 'Menghasilkan 1 jika salah satu bit adalah 1',
    xor: 'Menghasilkan 1 jika bit berbeda',
    not: 'Membalik semua bit (0 menjadi 1, 1 menjadi 0)',
    nand: 'Kebalikan dari AND (NOT AND)',
    nor: 'Kebalikan dari OR (NOT OR)',
    xnor: 'Kebalikan dari XOR (NOT XOR)',
    leftShift: 'Menggeser bit ke kiri (mengalikan dengan 2)',
    rightShift: 'Menggeser bit ke kanan (membagi dengan 2)'
  };

  return (
    <div className="calculator-container">
      <h2>Calculator Operator Logika</h2>
      <p className="description">
        Kalkulator komprehensif untuk operasi logika bitwise dengan representasi binary dan hexadecimal
      </p>
      
      <div className="input-group">
        <div className="input-field">
          <label>Input A (Desimal):</label>
          <input
            type="number"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            placeholder="Masukkan angka pertama"
          />
          {input1 && (
            <div className="binary-display">
              Binary: {toBinary(parseInt(input1))} | Hex: {toHex(parseInt(input1))}
            </div>
          )}
        </div>
        <div className="input-field">
          <label>Input B (Desimal):</label>
          <input
            type="number"
            value={input2}
            onChange={(e) => setInput2(e.target.value)}
            placeholder="Masukkan angka kedua"
          />
          {input2 && (
            <div className="binary-display">
              Binary: {toBinary(parseInt(input2))} | Hex: {toHex(parseInt(input2))}
            </div>
          )}
        </div>
      </div>

      <div>
        <button className="btn-primary" onClick={calculate}>
          <CalcIcon size={18} />
          Hitung Operasi
        </button>
        <button className="btn-secondary" onClick={reset}>
          <RotateCcw size={18} />
          Reset
        </button>
      </div>

      {results && (
        <>
          <div className="tabs-container">
            <button 
              className={`tab ${activeTab === 'basic' ? 'active' : ''}`}
              onClick={() => setActiveTab('basic')}
            >
              Operasi Dasar
            </button>
            <button 
              className={`tab ${activeTab === 'extended' ? 'active' : ''}`}
              onClick={() => setActiveTab('extended')}
            >
              Operasi Extended
            </button>
            <button 
              className={`tab ${activeTab === 'shift' ? 'active' : ''}`}
              onClick={() => setActiveTab('shift')}
            >
              Shift Operations
            </button>
          </div>

          {activeTab === 'basic' && (
            <div className="results-grid">
              <div className="result-card">
                <span className="result-label">AND (A & B)</span>
                <span className="result-value">{results.and}</span>
                <div className="binary-display">{results.binary_and}</div>
              </div>
              <div className="result-card">
                <span className="result-label">OR (A | B)</span>
                <span className="result-value">{results.or}</span>
                <div className="binary-display">{results.binary_or}</div>
              </div>
              <div className="result-card">
                <span className="result-label">XOR (A ^ B)</span>
                <span className="result-value">{results.xor}</span>
                <div className="binary-display">{results.binary_xor}</div>
              </div>
              <div className="result-card">
                <span className="result-label">NOT A (~A)</span>
                <span className="result-value">{results.not_a}</span>
                <div className="binary-display">{toBinary(results.not_a)}</div>
              </div>
              <div className="result-card">
                <span className="result-label">NOT B (~B)</span>
                <span className="result-value">{results.not_b}</span>
                <div className="binary-display">{toBinary(results.not_b)}</div>
              </div>
            </div>
          )}

          {activeTab === 'extended' && (
            <div className="results-grid">
              <div className="result-card">
                <span className="result-label">NAND (~(A & B))</span>
                <span className="result-value">{results.nand}</span>
                <div className="binary-display">{toBinary(results.nand)}</div>
              </div>
              <div className="result-card">
                <span className="result-label">NOR (~(A | B))</span>
                <span className="result-value">{results.nor}</span>
                <div className="binary-display">{toBinary(results.nor)}</div>
              </div>
              <div className="result-card">
                <span className="result-label">XNOR (~(A ^ B))</span>
                <span className="result-value">{results.xnor}</span>
                <div className="binary-display">{toBinary(results.xnor)}</div>
              </div>
            </div>
          )}

          {activeTab === 'shift' && (
            <div className="results-grid">
              <div className="result-card">
                <span className="result-label">Left Shift (A &lt;&lt; 1)</span>
                <span className="result-value">{results.left_shift}</span>
                <div className="binary-display">{toBinary(results.left_shift)}</div>
                <span className="badge badge-info">× 2</span>
              </div>
              <div className="result-card">
                <span className="result-label">Right Shift (A &gt;&gt; 1)</span>
                <span className="result-value">{results.right_shift}</span>
                <div className="binary-display">{toBinary(results.right_shift)}</div>
                <span className="badge badge-info">÷ 2</span>
              </div>
            </div>
          )}

          <div className="operator-info">
            <h3><Info size={20} style={{ display: 'inline', marginRight: '8px' }} />Informasi Operator</h3>
            {activeTab === 'basic' && (
              <>
                <p><strong>AND:</strong> {operatorInfo.and}</p>
                <p><strong>OR:</strong> {operatorInfo.or}</p>
                <p><strong>XOR:</strong> {operatorInfo.xor}</p>
                <p><strong>NOT:</strong> {operatorInfo.not}</p>
              </>
            )}
            {activeTab === 'extended' && (
              <>
                <p><strong>NAND:</strong> {operatorInfo.nand}</p>
                <p><strong>NOR:</strong> {operatorInfo.nor}</p>
                <p><strong>XNOR:</strong> {operatorInfo.xnor}</p>
              </>
            )}
            {activeTab === 'shift' && (
              <>
                <p><strong>Left Shift:</strong> {operatorInfo.leftShift}</p>
                <p><strong>Right Shift:</strong> {operatorInfo.rightShift}</p>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Calculator;