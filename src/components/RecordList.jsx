import { useState } from 'react';
import { Search, Trash2, FileSpreadsheet } from 'lucide-react';
import { motion } from 'framer-motion';

export function RecordList({ records, onDelete }) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredRecords = records.filter(record =>
        Object.values(record).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const handleExport = () => {
        if (!records.length) return;

        const headers = ["Name", "Custom ID", "Mobile", "Gender", "Age", "DOB", "Education", "Marital Status", "Address", "Village", "Tehsil", "District", "State", "Pincode", "Applied Date"];

        const csvContent = [
            headers.join(","),
            ...records.map(r => [
                `"${r.name || ''}"`,
                `"${r.customId || ''}"`,
                `"${r.mobile || ''}"`,
                `"${r.gender || ''}"`,
                `"${r.age || ''}"`,
                `"${r.dob || ''}"`,
                `"${r.education || ''}"`,
                `"${r.maritalStatus || ''}"`,
                `"${r.address || ''}"`,
                `"${r.village || ''}"`,
                `"${r.tehsil || ''}"`,
                `"${r.district || ''}"`,
                `"${r.state || ''}"`,
                `"${r.pincode || ''}"`,
                `"${r.appliedDate || ''}"`
            ].join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);

        link.setAttribute("href", url);
        link.setAttribute("download", `records_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[calc(100vh-140px)]"
        >
            <div className="bg-slate-50/50 p-6 border-b border-slate-100 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">All Records</h2>
                    <p className="text-slate-500 text-sm">{records.length} total entries</p>
                </div>

                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 w-64"
                        />
                    </div>
                    <button
                        onClick={handleExport}
                        className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 flex items-center gap-2"
                    >
                        <FileSpreadsheet size={18} />
                        Export
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name/ID</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Profile</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Mobile</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Address</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Applied Date</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredRecords.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-12 text-center text-slate-400">
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            filteredRecords.map((record) => (
                                <tr key={record.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-900">{record.name}</div>
                                        <div className="text-xs text-slate-500 font-mono flex flex-col gap-0.5 mt-1">
                                            <span className="text-slate-400">ID: <span className="text-slate-600">{record.customId || 'N/A'}</span></span>
                                            {(record.gender || record.age || record.dob) && (
                                                <span className="text-slate-500">
                                                    {[
                                                        record.gender,
                                                        record.age ? `${record.age} yrs` : null,
                                                        record.dob ? `Born: ${record.dob}` : null
                                                    ].filter(Boolean).join(' • ')}
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            {record.education && (
                                                <span className="inline-flex items-center px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium w-fit">
                                                    {record.education}
                                                </span>
                                            )}
                                            {record.maritalStatus && (
                                                <span className="text-sm text-slate-600">
                                                    {record.maritalStatus}
                                                </span>
                                            )}
                                            {!record.education && !record.maritalStatus && <span className="text-slate-400 text-sm">-</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-sm">{record.mobile || '-'}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1 text-sm">
                                            {record.address && <div className="text-slate-900 font-medium">{record.address}</div>}
                                            <div className="text-slate-600">
                                                {[
                                                    record.village,
                                                    record.tehsil ? `Tehsil: ${record.tehsil}` : null,
                                                    record.district,
                                                    record.state,
                                                    record.pincode
                                                ].filter(Boolean).join(', ')}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 tabular-nums text-sm">{record.appliedDate || '-'}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => onDelete(record.id)}
                                                className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
}
