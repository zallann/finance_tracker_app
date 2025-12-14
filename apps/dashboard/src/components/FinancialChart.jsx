import React, { useState } from 'react';
import {
    ComposedChart,
    Line,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { useChartData } from '../hooks/useDashboard';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

const FinancialChart = () => {
    const [period, setPeriod] = useState('7d');
    const { data: chartDataResponse, isLoading } = useChartData(period);
    const chartData = chartDataResponse?.data || [];

    const formatXAxis = (dateStr) => {
        try {
            const date = parseISO(dateStr);
            if (period === '7d') return format(date, 'eee', { locale: id });
            if (period === '30d') return format(date, 'd MMM', { locale: id });
            return format(date, 'MMM yy', { locale: id });
        } catch (e) {
            return dateStr;
        }
    };

    const formatTooltip = (value) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="rounded-xl border border-[#2c3829] bg-[#131811]/90 p-4 shadow-xl backdrop-blur-md">
                    <p className="mb-2 text-sm font-bold text-white">
                        {label ? formatXAxis(label) : ''}
                    </p>
                    {payload.map((entry, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs">
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: entry.color }}
                            ></span>
                            <span className="text-secondary-text capitalize">{entry.name}:</span>
                            <span className="font-bold text-white">
                                {formatTooltip(entry.value)}
                            </span>
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <section className="rounded-xl bg-card-dark p-6 md:p-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-lg font-bold text-white">Analisa Kuangan</h3>
                    <p className="text-sm text-secondary-text">Perbandingan Pemasukan vs Pengeluaran</p>
                </div>
                <div className="flex items-center rounded-full bg-[#2c3829] p-1">
                    <button
                        onClick={() => setPeriod('7d')}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${period === '7d'
                            ? 'bg-primary text-[#131811] shadow-sm'
                            : 'text-secondary-text hover:text-white'
                            }`}
                    >
                        7 Hari
                    </button>
                    <button
                        onClick={() => setPeriod('30d')}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${period === '30d'
                            ? 'bg-primary text-[#131811] shadow-sm'
                            : 'text-secondary-text hover:text-white'
                            }`}
                    >
                        30 Hari
                    </button>
                    <button
                        onClick={() => setPeriod('1y')}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${period === '1y'
                            ? 'bg-primary text-[#131811] shadow-sm'
                            : 'text-secondary-text hover:text-white'
                            }`}
                    >
                        1 Tahun
                    </button>
                </div>
            </div>

            <div className="h-[300px] w-full">
                {isLoading ? (
                    <div className="flex h-full w-full items-center justify-center">
                        <span className="material-symbols-outlined animate-spin text-primary">progress_activity</span>
                    </div>
                ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={chartData}>
                            <defs>
                                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#49e619" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#49e619" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid stroke="#2c3829" strokeDasharray="4 4" vertical={false} />
                            <XAxis
                                dataKey="date"
                                tickFormatter={formatXAxis}
                                stroke="#52654f"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                dy={10}
                            />
                            <YAxis hide />
                            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#2c3829', strokeWidth: 1 }} />
                            <Area
                                type="monotone"
                                dataKey="income"
                                name="Pemasukan"
                                stroke="#49e619"
                                fillOpacity={1}
                                fill="url(#incomeGradient)"
                                strokeWidth={3}
                            />
                            <Line
                                type="monotone"
                                dataKey="expense"
                                name="Pengeluaran"
                                stroke="#a4b89d"
                                strokeDasharray="5 5"
                                strokeWidth={2}
                                dot={false}
                            />
                        </ComposedChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-secondary-text">
                        <span className="material-symbols-outlined mb-2 text-4xl">bar_chart</span>
                        <p>Belum ada data transaksi</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default FinancialChart;
