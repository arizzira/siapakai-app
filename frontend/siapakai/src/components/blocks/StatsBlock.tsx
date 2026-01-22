import React from 'react';

export const StatsBlock = ({ data, color }: { data: any, color: string }) => (
  <section className="py-12 bg-slate-50 border-y border-slate-100">
    <div className="grid grid-cols-2 gap-4 text-center">
      {data.items?.map((item: any, idx: number) => (
        <div key={idx} className="p-4">
          <div className="text-3xl font-black mb-1" style={{ color: color }}>{item.value}</div>
          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{item.label}</div>
        </div>
      ))}
    </div>
  </section>
);