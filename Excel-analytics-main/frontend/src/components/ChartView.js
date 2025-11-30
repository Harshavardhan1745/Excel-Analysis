import React, { useState } from 'react';
import { Scatter } from 'react-chartjs-2';
import API from '../api/api';

export default function ChartView({ dataset }) {
  const [sheet, setSheet] = useState(dataset.sheets[0]);
  const [xCol, setXCol] = useState('');
  const [yCol, setYCol] = useState('');
  const [rows, setRows] = useState([]);

  const loadCols = () => Object.keys(dataset.data[sheet][0] || {});

  const query = async () => {
    const res = await API.post(`/data/${dataset._id}/query`, { sheet, xCol, yCol });
    setRows(res.data.rows);
  };

  const data = {
    datasets: [{ label: `${yCol} vs ${xCol}`, data: rows.map(r=>({x:r.x, y:r.y})) }]
  };

  return (
    <div>
      <select value={sheet} onChange={e=>setSheet(e.target.value)}>
        {dataset.sheets.map(s=><option key={s}>{s}</option>)}
      </select>
      <select onChange={e=>setXCol(e.target.value)}>
        {loadCols().map(c=><option key={c}>{c}</option>)}
      </select>
      <select onChange={e=>setYCol(e.target.value)}>
        {loadCols().map(c=><option key={c}>{c}</option>)}
      </select>
      <button onClick={query}>Plot</button>
      <Scatter data={data} />
    </div>
  );
}