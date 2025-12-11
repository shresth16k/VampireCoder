import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Moon, Sun, Code, Activity, TrendingUp } from 'lucide-react'
import useVampireData from './useVampireData'

function App() {
  const vampireData = useVampireData()
  const [activeChart, setActiveChart] = useState('lines')

  const totalLines = vampireData.reduce((sum, day) => sum + day.linesOfCode, 0)
  const avgProductivity = Math.round(vampireData.reduce((sum, day) => sum + day.productivity, 0) / vampireData.length)
  const peakDay = vampireData.reduce((max, day) => day.linesOfCode > max.linesOfCode ? day : max)

  return (
    <div className="min-h-screen bg-vampire-bg text-vampire-foreground p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-vampire-purple mb-2 flex items-center justify-center gap-3">
            <Moon className="w-8 h-8" />
            VampireCoder Analytics
            <Moon className="w-8 h-8" />
          </h1>
          <p className="text-vampire-comment text-lg">
            Tracking productivity in the shadows - where real coding happens
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-vampire-current p-6 rounded-lg border border-vampire-comment/20">
            <div className="flex items-center gap-3 mb-2">
              <Code className="w-6 h-6 text-vampire-green" />
              <h3 className="text-lg font-semibold text-vampire-green">Total Lines</h3>
            </div>
            <p className="text-3xl font-bold text-vampire-foreground">{totalLines.toLocaleString()}</p>
            <p className="text-vampire-comment text-sm">Last 30 days</p>
          </div>

          <div className="bg-vampire-current p-6 rounded-lg border border-vampire-comment/20">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-6 h-6 text-vampire-cyan" />
              <h3 className="text-lg font-semibold text-vampire-cyan">Avg Productivity</h3>
            </div>
            <p className="text-3xl font-bold text-vampire-foreground">{avgProductivity}%</p>
            <p className="text-vampire-comment text-sm">Vampire efficiency</p>
          </div>

          <div className="bg-vampire-current p-6 rounded-lg border border-vampire-comment/20">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-6 h-6 text-vampire-pink" />
              <h3 className="text-lg font-semibold text-vampire-pink">Peak Day</h3>
            </div>
            <p className="text-3xl font-bold text-vampire-foreground">{peakDay.linesOfCode}</p>
            <p className="text-vampire-comment text-sm">{peakDay.date} ({peakDay.day})</p>
          </div>
        </div>

        {/* Chart Controls */}
        <div className="flex justify-center items-center gap-4 mb-6 flex-wrap">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveChart('lines')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeChart === 'lines'
                  ? 'bg-vampire-purple text-vampire-bg'
                  : 'bg-vampire-current text-vampire-foreground hover:bg-vampire-comment/20'
              }`}
            >
              Lines of Code
            </button>
            <button
              onClick={() => setActiveChart('sunlight')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeChart === 'sunlight'
                  ? 'bg-vampire-orange text-vampire-bg'
                  : 'bg-vampire-current text-vampire-foreground hover:bg-vampire-comment/20'
              }`}
            >
              Sunlight Hours
            </button>
            <button
              onClick={() => setActiveChart('correlation')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeChart === 'correlation'
                  ? 'bg-vampire-cyan text-vampire-bg'
                  : 'bg-vampire-current text-vampire-foreground hover:bg-vampire-comment/20'
              }`}
            >
              Correlation
            </button>
          </div>
          
          <button
            onClick={() => alert('Exporting Vampire Data...')}
            className="px-4 py-2 rounded-lg font-medium bg-vampire-pink text-vampire-bg hover:bg-vampire-pink/80 transition-colors flex items-center gap-2"
          >
            Download Report
          </button>
        </div>

        {/* Charts */}
        <div className="bg-vampire-current p-6 rounded-lg border border-vampire-comment/20">
          <ResponsiveContainer width="100%" height={400}>
            {activeChart === 'lines' && (
              <AreaChart data={vampireData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#6272a4" />
                <XAxis 
                  dataKey="day" 
                  stroke="#f8f8f2"
                  fontSize={12}
                />
                <YAxis stroke="#f8f8f2" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#44475a',
                    border: '1px solid #6272a4',
                    borderRadius: '8px',
                    color: '#f8f8f2'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="linesOfCode"
                  stroke="#50fa7b"
                  fill="#50fa7b"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </AreaChart>
            )}

            {activeChart === 'sunlight' && (
              <LineChart data={vampireData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#6272a4" />
                <XAxis 
                  dataKey="day" 
                  stroke="#f8f8f2"
                  fontSize={12}
                />
                <YAxis stroke="#f8f8f2" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#44475a',
                    border: '1px solid #6272a4',
                    borderRadius: '8px',
                    color: '#f8f8f2'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sunlight"
                  stroke="#ffb86c"
                  strokeWidth={3}
                  dot={{ fill: '#ffb86c', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            )}

            {activeChart === 'correlation' && (
              <LineChart data={vampireData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#6272a4" />
                <XAxis 
                  dataKey="day" 
                  stroke="#f8f8f2"
                  fontSize={12}
                />
                <YAxis 
                  yAxisId="left"
                  stroke="#50fa7b" 
                  fontSize={12}
                  domain={[0, 500]}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  stroke="#ffb86c" 
                  fontSize={12}
                  domain={[10, 14]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#44475a',
                    border: '1px solid #6272a4',
                    borderRadius: '8px',
                    color: '#f8f8f2'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="linesOfCode"
                  stroke="#50fa7b"
                  strokeWidth={2}
                  name="Lines of Code"
                  yAxisId="left"
                />
                <Line
                  type="monotone"
                  dataKey="sunlight"
                  stroke="#ffb86c"
                  strokeWidth={2}
                  name="Sunlight Hours"
                  yAxisId="right"
                />
              </LineChart>
            )}

           
          </ResponsiveContainer>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-vampire-comment">
          <p className="flex items-center justify-center gap-2">
            <Sun className="w-4 h-4" />
            Less sunlight = More code
            <Moon className="w-4 h-4" />
          </p>
        </div>
      </div>
    </div>
  )
}

export default App