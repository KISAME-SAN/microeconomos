/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip
} from 'recharts';

interface BasketItem {
  icon: string;
  count: number;
}

function Basket({ name, items, compact = false }: { name: string; items: BasketItem[]; compact?: boolean }) {
  return (
    <div className={`flex flex-col items-center ${compact ? 'gap-2' : 'gap-5'}`}>
      <div className={`${compact ? 'w-[100px] h-[100px]' : 'w-[200px] h-[200px]'} rounded-full border-4 border-[#B0BEC5] bg-white shadow-lg flex justify-center items-center overflow-hidden p-2`}>
        <div className={`flex flex-wrap justify-center items-center gap-1 ${compact ? 'text-[1.8rem]' : 'text-[3.2rem]'} drop-shadow-md max-w-full leading-none`}>
          {items.map((item, idx) => (
            Array.from({ length: item.count }).map((_, i) => (
              <span 
                key={`${idx}-${i}`} 
                className={`
                  ${item.icon === '🍌' ? 'transform scale-x-[-1] rotate-[15deg]' : ''}
                  ${item.icon === '🍊' ? (compact ? 'text-[2rem]' : 'text-[3.8rem]') : ''}
                  ${item.icon === '🍓' ? (compact ? 'text-[1.6rem]' : 'text-[3rem]') : ''}
                `}
              >
                {item.icon}
              </span>
            ))
          ))}
        </div>
      </div>
      <div className={`bg-[#6CB4EE] border-3 border-black rounded-[18px] ${compact ? 'p-1.5 w-[140px]' : 'p-3 w-[240px]'} shadow-[3px_3px_0px_rgba(0,0,0,0.15)]`}>
        <h3 className={`m-0 text-center font-bold text-black uppercase ${compact ? 'text-xs mb-0.5' : 'text-xl mb-2'}`}>panier {name}</h3>
        <div className="flex justify-between items-center px-2">
          {items.map((item, idx) => (
            <div key={idx} className={`flex items-center gap-1 font-bold text-black ${compact ? 'text-sm' : 'text-2xl'}`}>
              {item.count} <span className={`${compact ? 'text-lg' : 'text-3xl'} drop-shadow-sm`}>{item.icon}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BudgetGraphic() {
  const [revenue, setRevenue] = useState(2000);
  const [p1, setP1] = useState(100);
  const [p2, setP2] = useState(200);

  // Stockage de la position n-1 (avant modification)
  const [prevSettings, setPrevSettings] = useState({ r: 2000, p1: 100, p2: 200 });
  const [showPrev, setShowPrev] = useState(false);

  const xMax = revenue / p1;
  const yMax = revenue / p2;

  const xMaxPrev = prevSettings.r / prevSettings.p1;
  const yMaxPrev = prevSettings.r / prevSettings.p2;

  // Création des deux points pour la droite actuelle
  const data = [
    { x: 0, y: yMax, yPrev: yMaxPrev },
    { x: Math.max(xMax, xMaxPrev), y: null, yPrev: null }, // Point de calcul pour l'axe
  ];

  // On utilise deux séries distinctes pour plus de clarté
  const currentLine = [
    { x: 0, y: yMax },
    { x: xMax, y: 0 }
  ];

  const prevLine = [
    { x: 0, y: yMaxPrev },
    { x: xMaxPrev, y: 0 }
  ];

  const handleStartChange = () => {
    setPrevSettings({ r: revenue, p1: p1, p2: p2 });
    setShowPrev(true);
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Contrôles Interactifs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <label className="flex justify-between text-sm font-bold text-gray-700">
            <span>Revenu (R)</span>
            <span className="text-blue-600 font-mono">{revenue} FCFA</span>
          </label>
          <input 
            type="range" min="500" max="5000" step="100" 
            value={revenue} 
            onMouseDown={handleStartChange}
            onChange={(e) => setRevenue(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
        
        <div className="space-y-3">
          <label className="flex justify-between text-sm font-bold text-gray-700">
            <span>Prix Orange (P₁)</span>
            <span className="text-orange-600 font-mono">{p1} FCFA</span>
          </label>
          <input 
            type="range" min="10" max="500" step="10" 
            value={p1} 
            onMouseDown={handleStartChange}
            onChange={(e) => setP1(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
        </div>

        <div className="space-y-3">
          <label className="flex justify-between text-sm font-bold text-gray-700">
            <span>Prix Pomme (P₂)</span>
            <span className="text-red-600 font-mono">{p2} FCFA</span>
          </label>
          <input 
            type="range" min="10" max="500" step="10" 
            value={p2} 
            onMouseDown={handleStartChange}
            onChange={(e) => setP2(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
        </div>
      </div>

      {/* Zone Graphique */}
      <div className="h-[450px] w-full bg-white relative">
        {showPrev && (
          <div className="absolute top-4 right-4 flex items-center gap-2 text-sm font-bold text-red-400 bg-red-50/50 px-3 py-1 rounded-full border border-red-100">
            <span className="w-3 h-0.5 bg-red-400 border border-dashed"></span> Situation Précédente
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart margin={{ top: 20, right: 40, left: 20, bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis 
              type="number" 
              dataKey="x" 
              domain={[0, 60]} 
              stroke="#9ca3af"
              fontSize={12}
              tickCount={7}
              label={{ value: 'Quantité d\'Oranges (x1)', position: 'bottom', offset: 20, fill: '#4b5563', fontWeight: 'bold' }} 
            />
            <YAxis 
              type="number" 
              domain={[0, 60]}
              stroke="#9ca3af"
              fontSize={12}
              tickCount={7}
              label={{ value: 'Quantité de Pommes (x2)', angle: -90, position: 'left', offset: 0, fill: '#4b5563', fontWeight: 'bold' }} 
            />
            <Tooltip 
              cursor={{ stroke: '#94a3b8', strokeWidth: 1 }}
              contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [value.toFixed(1), "Unités"]}
            />
            
            {/* Ligne Précédente (n-1) */}
            {showPrev && (
              <Line 
                data={prevLine}
                type="linear" 
                dataKey="y" 
                stroke="#f87171" 
                strokeWidth={2} 
                strokeDasharray="5 5"
                dot={false}
                opacity={0.4}
                isAnimationActive={false}
              />
            )}

            {/* Ligne Actuelle */}
            <Line 
              data={currentLine}
              type="linear" 
              dataKey="y" 
              stroke="#2563eb" 
              strokeWidth={4} 
              dot={{ r: 6, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }} 
              activeDot={{ r: 8, fill: '#1e40af' }}
              isAnimationActive={true}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center flex-wrap gap-8 text-center bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
        <p className="text-xl font-bold text-gray-800">
          Équation : <span className="text-blue-600">{revenue}</span> = <span className="text-orange-500">{p1}</span>x₁ + <span className="text-red-500">{p2}</span>x₂
        </p>
        <p className="text-lg font-medium text-gray-600">
          Pente (P₁/P₂) : <span className="text-purple-600 font-bold">{(p1/p2).toFixed(2)}</span>
        </p>
      </div>
    </div>
  );
}

function IndifferenceCurveIllustration() {
  const u0 = 4;
  const generateCurveData = () => {
    const points = [];
    for (let x = 0.5; x <= 8; x += 0.1) {
      points.push({ x, y: u0 / x });
    }
    return points;
  };

  const curveData = generateCurveData();
  const points = [
    { id: 'B', x: 1, y: 4, color: '#4d7c0f' },
    { id: 'A', x: 2, y: 2, color: '#ef4444' },
    { id: 'C', x: 4, y: 1, color: '#a855f7' },
  ];

  return (
    <div className="w-full space-y-12 animate-in fade-in duration-1000">
      <div className="text-center space-y-3">
        <h4 className="text-xl font-bold text-gray-800">
          Courbe d'indifférence — B(1;4), A(2;2), C(4;1) | <span className="text-blue-600">U₀ = X·Y = 4</span>
        </h4>
        <p className="text-sm text-gray-500 max-w-2xl mx-auto">
          Tous les points sur cette courbe procurent le même niveau de satisfaction au consommateur.
        </p>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-2xl shadow-blue-900/5 relative overflow-hidden group">
        {/* Legend Overlay */}
        <div className="absolute top-6 right-8 z-10 bg-white/80 backdrop-blur-sm border border-gray-200 px-4 py-2 rounded-xl shadow-sm flex items-center gap-3">
          <div className="w-8 h-1 bg-blue-600 rounded-full"></div>
          <span className="text-xs font-bold text-gray-700 uppercase tracking-tighter">Courbe d'indifférence (U₀ = X·Y = 4)</span>
        </div>

        {/* Observation Bubble */}
        <div className="absolute top-[40%] right-[20%] z-10 bg-orange-50/90 backdrop-blur-sm border border-orange-100 p-4 rounded-2xl shadow-lg max-w-[200px] border-l-4 border-l-orange-400 transform rotate-1 transition-transform group-hover:rotate-0">
          <p className="text-xs text-orange-900 leading-normal font-medium">
            <span className="font-bold text-orange-600">A, B et C</span> procurent la même satisfaction. <br/>
            <span className="italic">U₀ = X·Y = 4</span>
          </p>
        </div>

        <div className="h-[500px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              margin={{ top: 20, right: 60, left: 40, bottom: 60 }}
              data={curveData}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={true} stroke="#f1f5f9" />
              
              <XAxis 
                type="number" 
                dataKey="x" 
                domain={[0, 7]} 
                tickCount={8}
                stroke="#64748b"
                fontSize={12}
                label={{ value: 'Quantité du bien X', position: 'bottom', offset: 30, fill: '#475569', fontWeight: 'bold' }}
              />
              <YAxis 
                type="number" 
                domain={[0, 6]}
                tickCount={7}
                stroke="#64748b"
                fontSize={12}
                label={{ value: 'Quantité du bien Y', angle: -90, position: 'left', offset: 10, fill: '#475569', fontWeight: 'bold' }}
              />

              {/* Dotted lines for points */}
              {points.map(p => (
                <Line
                  key={`line-h-${p.id}`}
                  data={[{x: 0, y: p.y}, {x: p.x, y: p.y}]}
                  dataKey="y"
                  stroke={p.color}
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                />
              ))}
              {points.map(p => (
                <Line
                  key={`line-v-${p.id}`}
                  data={[{x: p.x, y: 0}, {x: p.x, y: p.y}]}
                  dataKey="y"
                  stroke={p.color}
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                />
              ))}

              {/* Main Indifference Curve */}
              <Line 
                data={curveData}
                type="monotone" 
                dataKey="y" 
                stroke="#1d4ed8" 
                strokeWidth={5} 
                dot={false}
                isAnimationActive={true}
                animationDuration={1500}
              />

              {/* Named Points */}
              <Line 
                data={points}
                dataKey="y"
                stroke="transparent"
                dot={(props: any) => {
                  const { cx, cy, payload } = props;
                  const p = payload as any;
                  return (
                    <g key={p.id}>
                      <circle cx={cx} cy={cy} r={8} fill={p.color} stroke="#fff" strokeWidth={3} className="shadow-lg" />
                      <text 
                        x={cx + 12} 
                        y={cy - 12} 
                        fill={p.color} 
                        fontSize={16} 
                        fontWeight="bold"
                        className="drop-shadow-sm"
                      >
                        {p.id} ({p.x};{p.y})
                      </text>
                    </g>
                  );
                }}
                isAnimationActive={false}
              />

              {/* U0 Label at the end */}
              <Line 
                data={[{ x: 6, y: u0/6 }]}
                dataKey="y"
                stroke="none"
                label={() => (
                  <text 
                    x={550} 
                    y={320} 
                    fill="#1d4ed8" 
                    fontSize={22} 
                    fontWeight="extrabold" 
                    fontStyle="italic"
                  >
                    U₀
                  </text>
                )}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}

function NonIntersectsIllustration() {
  const generateData = () => {
    const points = [];
    for (let x = 0.5; x <= 8; x += 0.1) {
      const y1 = x >= 0.7 ? 6 / x : null;
      const y2 = x >= 1.0 ? 2 * Math.pow(3 / x, 1.5) : null;
      points.push({ x, y1, y2 });
    }
    return points;
  };

  const data = generateData();
  const points = [
    { id: 'A', x: 1.5, y: 4, color: '#1d4ed8', label: 'sur U₁ seulement', pos: 'left' },
    { id: 'B', x: 1.5, y: 5.66, color: '#ef4444', label: 'sur U₂ seulement', pos: 'right' },
    { id: 'C', x: 3, y: 2, color: '#f97316', label: 'Point de croisement', pos: 'right' },
  ];

  return (
    <div className="w-full space-y-12 animate-in fade-in duration-1000">
      <div className="text-center space-y-3">
        <h4 className="text-xl font-bold text-gray-800">
          Deux courbes d'indifférence ne peuvent jamais se croiser
          <br />
          <span className="text-red-500 text-base font-medium opacity-80 italic">— Violation de la transitivité —</span>
        </h4>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-2xl shadow-blue-900/5 relative group">
        {/* Legend Overlay */}
        <div className="absolute top-6 left-8 z-10 bg-white/90 backdrop-blur-sm border border-gray-100 px-5 py-3 rounded-2xl shadow-lg space-y-2 border-l-4 border-l-blue-600">
          <div className="flex items-center gap-3">
            <div className="w-8 h-1 bg-blue-600 rounded-full"></div>
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tight">Courbe U₁ (passe par A et C)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-1 border-t-2 border-dashed border-red-500"></div>
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tight">Courbe U₂ (passe par B et C)</span>
          </div>
        </div>

        <div className="h-[550px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              margin={{ top: 20, right: 60, left: 40, bottom: 60 }}
              data={data}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={true} stroke="#f1f5f9" />
              
              <XAxis 
                type="number" 
                dataKey="x" 
                domain={[0, 7]} 
                tickCount={8}
                stroke="#64748b"
                fontSize={12}
                label={{ value: 'Quantité du bien X', position: 'bottom', offset: 30, fill: '#475569', fontWeight: 'bold' }}
              />
              <YAxis 
                type="number" 
                domain={[0, 9]}
                tickCount={10}
                stroke="#64748b"
                fontSize={12}
                label={{ value: 'Quantité du bien Y', angle: -90, position: 'left', offset: 10, fill: '#475569', fontWeight: 'bold' }}
              />

              {/* Main Curves */}
              <Line 
                dataKey="y1" 
                stroke="#1d4ed8" 
                strokeWidth={5} 
                dot={false}
                isAnimationActive={true}
                animationDuration={2000}
              />
              <Line 
                dataKey="y2" 
                stroke="#ef4444" 
                strokeWidth={4} 
                strokeDasharray="8 4"
                dot={false}
                isAnimationActive={true}
                animationDuration={2500}
              />

              {/* Contradiction Points */}
              <Line 
                data={points}
                dataKey="y"
                stroke="transparent"
                dot={(props: any) => {
                  const { cx, cy, payload } = props;
                  const p = payload as any;
                  return (
                    <g key={p.id}>
                      <circle cx={cx} cy={cy} r={8} fill={p.color} stroke="#fff" strokeWidth={3} className="shadow-lg" />
                      <text 
                        x={cx + (p.pos === 'right' ? 15 : -15)} 
                        y={cy - 12} 
                        fill={p.color} 
                        fontSize={16} 
                        fontWeight="black"
                        textAnchor={p.pos === 'right' ? 'start' : 'end'}
                        className="drop-shadow-sm"
                      >
                        {p.id} ({p.x} ; {p.y.toFixed(2)})
                        <tspan x={cx + (p.pos === 'right' ? 15 : -15)} dy="18" fontSize={11} fontWeight="bold" opacity={0.8}>
                          {p.label}
                        </tspan>
                      </text>
                    </g>
                  );
                }}
                isAnimationActive={false}
              />

              {/* Labels for U1 / U2 at bottom */}
              <Line 
                data={[{ x: 6.5, y: 0.92 }]} // approx for U1
                dataKey="y" stroke="none" label={() => (<text x={600} y={490} fill="#1d4ed8" fontSize={24} fontWeight="black" fontStyle="italic">U₁</text>)}
              />
              <Line 
                data={[{ x: 6.5, y: 0.6 }]} // approx for U2
                dataKey="y" stroke="none" label={() => (<text x={600} y={525} fill="#ef4444" fontSize={24} fontWeight="black" fontStyle="italic">U₂</text>)}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Contradiction Box - Moved Below Graph */}
      <div className="bg-amber-50 border-2 border-amber-300 p-8 rounded-[3rem] shadow-xl max-w-2xl mx-auto -mt-6 relative z-10 animate-in slide-in-from-bottom duration-700">
        <div className="flex items-center gap-4 mb-6">
           <div className="bg-amber-400 p-2 rounded-full text-white shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
           </div>
           <h5 className="font-black text-amber-900 uppercase tracking-widest text-lg">Démonstration de la Contradiction</h5>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-amber-100 shadow-sm">
              <span className="font-bold text-gray-700">A ~ C</span>
              <span className="text-xs font-black text-blue-600 px-3 py-1 bg-blue-50 rounded-full">Sur U₁</span>
            </div>
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-amber-100 shadow-sm">
              <span className="font-bold text-gray-700">B ~ C</span>
              <span className="text-xs font-black text-red-600 px-3 py-1 bg-red-50 rounded-full">Sur U₂</span>
            </div>
            <div className="p-4 bg-amber-100/50 rounded-2xl border border-amber-200">
              <p className="text-amber-800 text-xs mb-2 font-bold uppercase tracking-tight opacity-70">Par transitivité :</p>
              <p className="text-2xl font-black text-amber-900">A ~ B</p>
            </div>
          </div>
          
          <div className="bg-red-50 p-6 rounded-3xl border-2 border-red-200 flex flex-col justify-center text-center">
            <p className="text-red-900 line-through opacity-50 mb-2 font-medium italic text-sm">
              Mais graphiquement, B est strictement au-dessus de A... (B contient plus de bien Y pour autant de bien X)
            </p>
            <p className="text-red-600 font-black text-xl mb-1 uppercase tracking-tighter">B ≻ A</p>
            <div className="h-px bg-red-200 my-3 w-1/2 mx-auto"></div>
            <p className="text-red-900 font-bold text-sm bg-white py-2 px-4 rounded-xl border border-red-100">
              ➔ CONCLUSION : ABSURDE !
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div 
      id="root-container"
      className="min-h-screen w-full bg-white transition-colors duration-300 flex flex-col items-center px-4"
    >
      <header className="w-full max-w-4xl pt-20 pb-10 text-center">
        <h1 
          id="course-title"
          className="text-3xl md:text-4xl font-bold tracking-tight text-blue-600 uppercase"
        >
          La Microéconomie du Consommateur
        </h1>
      </header>

      <main className="w-full max-w-4xl pb-20 space-y-12 text-gray-800">
        <section id="section-1" className="space-y-6">
          <h2 className="text-2xl font-bold text-blue-600">
            I. DÉFINITION ET NOTION DE BASE EN MICROÉCONOMIE
          </h2>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-blue-500">
              1. DÉFINITION DE LA MICROÉCONOMIE
            </h3>
            
            <p className="text-lg leading-relaxed text-gray-700">
              La microéconomie est la branche de la théorie économique qui étudie le comportement et les décisions des agents économiques individuels ainsi que leurs interactions au sein de différents types de marchés.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-blue-500">
              2. LA NOTION DE PANIER DE BIENS
            </h3>
            
            <p className="text-lg leading-relaxed text-gray-700">
              Un panier de biens désigne une combinaison spécifique de quantités de différents biens et services qu'un agent économique peut choisir de consommer au cours d'une période donnée.
            </p>

            <div className="flex flex-wrap justify-center gap-12 mt-12 pb-12">
              <Basket name="A" items={[{ icon: '🍎', count: 2 }, { icon: '🍊', count: 1 }]} />
              <Basket name="B" items={[{ icon: '🍎', count: 1 }, { icon: '🍌', count: 2 }]} />
              <Basket name="C" items={[{ icon: '🍎', count: 1 }, { icon: '🍓', count: 2 }]} />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-blue-500">
              3. ANNOTATIONS DES PANIERS DE BIENS
            </h3>
            
            <div className="text-lg leading-relaxed space-y-4">
              <p>Pour annoter les paniers de bien en microéconomie on utilise la structure suivante :</p>
              
              <p className="text-red-500 font-bold text-center text-xl">
                A (x1 , x2) ou A (X , Y)
              </p>
              
              <div className="space-y-1">
                <p className="text-blue-400 font-medium italic">A : le panier</p>
                <p className="text-blue-400 font-medium italic">X ou x1 : quantité du bien 1</p>
                <p className="text-blue-400 font-medium italic">Y ou x2 : quantité du bien 2</p>
              </div>
              
              <p className="pt-2">
                <span className="text-red-500 font-bold">Exemple : </span>
                <span className="text-orange-600 font-semibold">A(2 , 1) ; B(1 , 2) ; C(1 , 2)</span>
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-6">
            <h3 className="text-xl font-semibold text-blue-500">
              4. LES RELATIONS DE PRÉFÉRENCES ET LEURS ANNOTATIONS
            </h3>
            
            <div className="text-lg leading-relaxed space-y-4">
              <p>En microéconomie les préférences du consommateur peuvent être annotées comme suite :</p>
              
              <ul className="space-y-4 pl-4 pt-2">
                <li className="flex items-center gap-4">
                  <span className="text-orange-600 font-bold border-b-2 border-orange-200">A ≻ B</span>
                  <span className="text-gray-700">: « A est <span className="text-red-600 font-extrabold">strictement préféré</span> à B »</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="text-orange-600 font-bold border-b-2 border-orange-200">A ~ B</span>
                  <span className="text-gray-700">: « A est <span className="text-red-600 font-extrabold">indifférent</span> à B »</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="text-orange-600 font-bold border-b-2 border-orange-200">A ≽ B</span>
                  <span className="text-gray-700">: « A est <span className="text-red-600 font-extrabold">au moins aussi préféré</span> que B »</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-8 pt-8">
            <h3 className="text-xl font-semibold text-blue-500">
              5. LES AXIOMES DE LA MICROÉCONOMIE DU CONSOMMATEUR
            </h3>

            <p className="text-lg leading-relaxed text-gray-700">
              Pour que <span className="text-orange-500">la théorie soit cohérente</span> et qu'on puisse représenter <span className="text-orange-500">les préférences par une fonction d'utilité</span>, on pose un ensemble <span className="text-red-500 font-semibold">d'hypothèses fondamentales</span> appelées <span className="text-red-500 font-semibold">axiomes</span>. Ces axiomes <span className="text-orange-500">ne se démontrent pas</span> : ils se posent comme <span className="text-red-600 font-bold">des postulats de rationalité</span>.
            </p>

            {/* A. REFLEXIVITE */}
            <div className="space-y-4 pt-4">
              <h4 className="text-lg font-bold text-red-500 text-center uppercase tracking-wide">A. AXIOME DE LA REFLEXIVITE</h4>
              <p className="text-lg text-gray-700">
                Un consommateur préfère (au sens large) <span className="text-orange-500">tout panier à lui-même</span>. C'est l'axiome <span className="text-orange-500">le plus évident</span> : il dit simplement <span className="text-red-500 font-bold">qu'un panier est au moins aussi bien que lui-même</span>. Sans cette propriété, la relation <span className="text-red-600 font-bold">≽</span> ne serait pas bien définie.
              </p>
              <div className="flex justify-center items-center gap-4 pt-2">
                <Basket name="A" items={[{ icon: '🍎', count: 2 }, { icon: '🍊', count: 1 }]} />
                <span className="text-4xl font-bold text-orange-500">≽</span>
                <Basket name="A" items={[{ icon: '🍎', count: 2 }, { icon: '🍊', count: 1 }]} />
              </div>
            </div>

            {/* B. COMPLETUDE */}
            <div className="space-y-4 pt-8">
              <h4 className="text-lg font-bold text-red-500 text-center uppercase tracking-wide">B. AXIOME DE LA COMPLETUDE OU COMPARABLITE</h4>
              <p className="text-lg text-gray-700">
                <span className="text-blue-400 font-bold italic">Énoncé : </span> Pour tous paniers A et B, <span className="text-orange-500 font-semibold">soit A ≽ B, soit B ≽ A, soit les deux à la fois</span>.
              </p>
              <p className="text-lg text-gray-700">
                <span className="text-orange-500 font-bold">Cet axiome</span> affirme que <span className="text-orange-600">le consommateur est toujours capable de comparer deux paniers</span>. Il ne peut <span className="text-blue-400 font-semibold">jamais se retrouver dans une situation d'incomparabilité</span> (« <span className="text-green-600 font-medium">je ne sais pas du tout lequel je préfère</span> »).
              </p>
              <div className="flex justify-center items-center flex-wrap gap-8 pt-2">
                <div className="flex items-center gap-4">
                  <Basket name="A" items={[{ icon: '🍎', count: 2 }]} />
                  <span className="text-4xl font-bold text-gray-400 mx-4">?</span>
                  <Basket name="B" items={[{ icon: '🍊', count: 2 }]} />
                </div>
                <div className="text-blue-600 font-bold border-b-2 border-blue-200 lg:ml-8 text-xl">
                  Toujours comparable
                </div>
              </div>
            </div>

            {/* C. NON SATURATION */}
            <div className="space-y-4 pt-8">
              <h4 className="text-lg font-bold text-red-500 text-center uppercase tracking-wide">C. AXIOME DE LA NON SATURATION</h4>
              <p className="text-lg text-gray-700">
                <span className="text-blue-400 font-bold italic">Énoncé : </span> Si <span className="text-red-500 font-bold">A</span> contient au <span className="text-orange-500">moins autant de chaque bien</span> que <span className="text-red-500 font-bold">B</span>, et <span className="text-orange-600">strictement plus d'au moins un bien</span>, alors <span className="text-red-600 font-bold">A ≻ B</span>.
              </p>
              <p className="text-lg text-gray-700">
                <span className="text-blue-400 font-bold italic text-base">Autrement dit : </span> <span className="text-red-500 font-extrabold">plus c'est mieux</span>. Le consommateur ne <span className="text-red-600">se sature jamais</span> d'un bien <span className="text-red-600 font-bold">il préfère toujours en avoir davantage</span>. Cet axiome exclut par hypothèse les biens « indésirables ».
              </p>
              <div className="pt-2 space-y-4">
                <p className="text-purple-600 font-bold underline italic text-center text-xl">EXEMPLE : A(4, 3) et B(2, 3) alors A ≻ B</p>
                <div className="flex justify-center items-center flex-wrap gap-12">
                  <Basket name="A" items={[{ icon: '🍎', count: 4 }, { icon: '🍊', count: 3 }]} />
                  <span className="text-6xl font-bold text-red-500">≻</span>
                  <Basket name="B" items={[{ icon: '🍎', count: 2 }, { icon: '🍊', count: 3 }]} />
                </div>
              </div>
            </div>

            {/* D. CONVEXITE */}
            <div className="space-y-4 pt-8 pb-12">
              <h4 className="text-lg font-bold text-red-500 text-center uppercase tracking-wide">D. AXIOME DE LA CONVEXITE</h4>
              <p className="text-lg text-gray-700">
                <span className="text-blue-400 font-bold italic">Énoncé : </span> Si <span className="text-orange-500 font-bold">A ~ B</span>, alors pour tout <span className="text-purple-600 font-bold">λ ∈ [0, 1]</span>, le panier mélangé <span className="text-red-600 font-bold">C = λA + (1-λ)B</span> est tel que <span className="text-red-600 font-bold">C ≽ A et C ≽ B</span>.
              </p>
              <p className="text-lg text-gray-700">
                <span className="text-red-500 font-bold">La convexité</span> traduit le goût pour <span className="text-blue-400 font-bold">la diversité</span> : <span className="text-blue-500">un mélange de deux paniers également appréciés est au moins aussi bien que chacun d'eux séparément</span>. En clair, le consommateur préfère <span className="text-orange-600 font-bold">les compromis aux extrêmes</span>.
              </p>
              <div className="flex flex-col items-center gap-10 pt-2">
                <div className="flex items-center gap-12">
                  <Basket name="A" items={[{ icon: '🍎', count: 4 }]} />
                  <span className="text-5xl font-bold text-orange-500">~</span>
                  <Basket name="B" items={[{ icon: '🍊', count: 4 }]} />
                </div>
                <div className="flex flex-col items-center gap-4">
                  <span className="text-2xl font-bold text-gray-400 animate-bounce">⬇ Mélange (compromis) ⬇</span>
                  <div className="flex items-center gap-12">
                    <Basket name="C" items={[{ icon: '🍎', count: 2 }, { icon: '🍊', count: 2 }]} />
                    <span className="text-6xl font-bold text-green-500">≽</span>
                    <div className="flex flex-col gap-4 font-bold text-gray-500 text-2xl">
                      <span className="border-2 border-gray-100 rounded-full w-12 h-12 flex items-center justify-center">A</span>
                      <span className="border-2 border-gray-100 rounded-full w-12 h-12 flex items-center justify-center">B</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-gray-200 my-16" />

        <section className="space-y-12">
          <h2 className="text-3xl font-bold text-center text-blue-600 border-b-4 border-blue-100 pb-4 uppercase tracking-wider">
            II. LA CONTRAINTE BUDGÉTAIRE
          </h2>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-blue-500">
              1. DÉFINITION
            </h3>
            
            <div className="text-lg leading-relaxed space-y-4 text-gray-700">
              <p>
                Le consommateur possède un budget fini il ne peut pas tout acheter car son budget, son revenue (R) est finie d'où la contrainte budgétaire.
              </p>
              <p>
                <span className="text-orange-500 font-bold">La contrainte budgétaire</span> est <span className="text-red-500 font-bold">l'ensemble des choix de consommation possibles</span> pour un individu compte tenu de son revenu et des prix des biens.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-blue-500">
              2. ÉQUATION DE LA CONTRAINTE BUDGÉTAIRE
            </h3>
            
            <div className="text-lg leading-relaxed space-y-4 text-gray-700">
              <p>L'équation de la contrainte budgétaire s'écrit :</p>
              
              <p className="text-red-500 font-bold text-center text-3xl">
                R = P₁x₁ + P₂x₂
              </p>
              
              <div className="space-y-1">
                <p className="text-blue-400 font-medium italic">R : le revenu disponible (budget total)</p>
                <p className="text-blue-400 font-medium italic">P₁ : prix du bien 1</p>
                <p className="text-blue-400 font-medium italic">x₁ : quantité de bien 1</p>
                <p className="text-blue-400 font-medium italic">P₂ : prix du bien 2</p>
                <p className="text-blue-400 font-medium italic">x₂ : quantité de bien 2</p>
              </div>

              <p>
                Cette équation exprime que la dépense totale pour l'achat des deux biens ne doit pas excéder le revenu du consommateur.
              </p>
            </div>
          </div>

          <div className="space-y-10 pt-6">
            <h3 className="text-xl font-semibold text-blue-500">
              3. GRAPHIQUE INTERACTIF DE LA CONTRAINTE
            </h3>
            <p className="text-lg text-gray-700 italic">
              Manipulez les réglettes pour voir comment le revenu et les prix modifient vos possibilités de consommation.
            </p>
            <BudgetGraphic />
          </div>
        </section>

        <hr className="border-gray-200 my-16" />

        <section id="section-3" className="space-y-12 pb-20">
          <h2 className="text-3xl font-bold text-center text-blue-600 border-b-4 border-blue-100 pb-4 uppercase tracking-wider">
            III. LES COURBES D'INDIFFÉRENCE
          </h2>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-blue-500">
              1. DÉFINITION
            </h3>
            
            <div className="text-lg leading-relaxed space-y-6 text-gray-700">
              <p>
                <span className="text-red-500 font-bold uppercase">La courbe d'indifférence</span> est le lieu géométrique de l'ensemble des paniers qui procurent le <span className="text-orange-500 font-bold">même niveau de satisfaction</span>.
              </p>
              
              <p className="italic text-gray-600">
                "De manière plus simple, la courbe d'indifférence, comme son nom l'indique, représente la courbe sur laquelle sont placés tous les paniers ayant le même niveau de préférence pour le consommateur."
              </p>
            </div>

            <div className="pt-10 space-y-8">
              <IndifferenceCurveIllustration />
            </div>

            <div className="pt-16 space-y-12">
              <h3 className="text-xl font-black text-blue-600 uppercase flex items-center gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">2</span>
                PROPRIÉTÉS DES COURBES D'INDIFFÉRENCE
              </h3>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-orange-600 flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                    A. Deux courbes d'indifférence ne peuvent jamais se croiser
                  </h4>
                  <p className="text-lg text-gray-700 leading-relaxed pl-6">
                    Cette propriété est cruciale pour la cohérence de la théorie. Si deux courbes de satisfaction se croisaient, cela signifierait qu'un même panier (le point de croisement) procure deux niveaux de satisfaction différents, ce qui violerait l'axiome de <span className="text-red-600 font-bold underline decoration-red-200">transitivité</span>.
                  </p>
                </div>
                
                <NonIntersectsIllustration />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

