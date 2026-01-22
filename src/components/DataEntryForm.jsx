import { useForm } from 'react-hook-form';
import { Save, Eraser, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function DataEntryForm({ onSave }) {
    const { register, handleSubmit, reset } = useForm();
    const [success, setSuccess] = useState(false);

    const onSubmit = async (data) => {
        try {
            await onSave(data);
            setSuccess(true);
            reset();
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            console.error("Failed to save:", error);
        }
    };

    const onError = (errors) => {
        console.error("Form validation errors:", errors);
    };

    const InputGroup = ({ label, id, type = "text", ...rest }) => (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-slate-700">{label}</label>
            <input
                id={id}
                type={type}
                className="px-3 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all outline-none"
                {...rest}
            />
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
        >
            <div className="bg-slate-50/50 p-6 border-b border-slate-100 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">New Entry</h2>
                    <p className="text-slate-500 text-sm">Fill in the details below to create a new record.</p>
                </div>
                {success && (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-full text-sm font-medium"
                    >
                        <CheckCircle2 size={16} />
                        Saved Successfully
                    </motion.div>
                )}
            </div>

            <form onSubmit={handleSubmit(onSubmit, onError)} className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {/* Personal Details Section */}
                <div className="col-span-1 md:col-span-2 lg:col-span-4 pb-2 border-b border-slate-100 mb-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Personal Information</h3>
                </div>

                <InputGroup label="Full Name" id="name" {...register("name", { required: true })} />
                <InputGroup label="ID Number" id="customId" {...register("customId")} />
                <InputGroup label="Mobile Number" id="mobile" {...register("mobile")} />
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="gender" className="text-sm font-medium text-slate-700">Gender</label>
                    <select id="gender" {...register("gender")} className="px-3 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all outline-none">
                        <option value="">Select...</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="maritalStatus" className="text-sm font-medium text-slate-700">Marital Status</label>
                    <select id="maritalStatus" {...register("maritalStatus")} className="px-3 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all outline-none">
                        <option value="">Select...</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                    </select>
                </div>

                <InputGroup label="Date of Birth" id="dob" type="date" {...register("dob")} />
                <InputGroup label="Age" id="age" type="number" {...register("age")} />
                <InputGroup label="Education" id="education" {...register("education")} />
                <InputGroup label="Applied Date" id="appliedDate" type="date" {...register("appliedDate", { required: true })} />

                {/* Location Details Section */}
                <div className="col-span-1 md:col-span-2 lg:col-span-4 pb-2 border-b border-slate-100 mb-2 mt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Location Details</h3>
                </div>

                <div className="col-span-1 md:col-span-2">
                    <InputGroup label="Address" id="address" {...register("address")} />
                </div>
                <InputGroup label="Village" id="village" {...register("village")} />
                <InputGroup label="Tehsil" id="tehsil" {...register("tehsil")} />
                <InputGroup label="District" id="district" {...register("district")} />

                <InputGroup label="State" id="state" {...register("state")} />
                <InputGroup label="Pincode" id="pincode" {...register("pincode")} />

                <div className="col-span-1 md:col-span-2 lg:col-span-4 pt-6 flex gap-3 justify-end border-t border-slate-100 mt-4">
                    <button
                        type="button"
                        onClick={() => reset()}
                        className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors flex items-center gap-2"
                    >
                        <Eraser size={18} />
                        Reset
                    </button>
                    <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 shadow-lg shadow-brand-500/30 transition-all flex items-center gap-2 active:scale-95"
                    >
                        <Save size={18} />
                        Save Record
                    </button>
                </div>
            </form>
        </motion.div>
    );
}
