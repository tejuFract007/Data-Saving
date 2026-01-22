import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';

export function DataEntryForm({ onSave, records = [] }) {
    const { register, handleSubmit, reset, setValue, watch } = useForm();
    const [currentIndex, setCurrentIndex] = useState(-1); // -1 means new record

    // Sort records by ID or creation date if needed. Assuming records are ordered.
    // Sync form with current index
    useEffect(() => {
        if (currentIndex >= 0 && records[currentIndex]) {
            const record = records[currentIndex];
            // Format dates if necessary
            const formattedRecord = {
                ...record,
                dob: record.dob, // Ensure format matches date input if needed
                appliedDate: record.appliedDate
            };
            // Set all fields
            Object.keys(formattedRecord).forEach(key => {
                setValue(key, formattedRecord[key]);
            });
        } else if (currentIndex === -1) {
            reset({
                name: '', customId: '', working: '',
                address: '', village: '', tehsil: '', district: '',
                state: '', pincode: '', dob: '', age: '',
                maritalStatus: '', gender: '', education: '', appliedDate: ''
            });
        }
    }, [currentIndex, records, reset, setValue]);

    const onSubmit = async (data) => {
        try {
            await onSave(data);
            alert("Record Saved Successfully!");
            // Optionally reset or move to the new record
            setCurrentIndex(-1); // Go back to new record mode
        } catch (error) {
            console.error("Failed to save:", error);
            alert("Error saving record.");
        }
    };

    const handleNewRecord = () => {
        setCurrentIndex(-1);
    };

    const handleFirst = () => {
        if (records.length > 0) setCurrentIndex(records.length - 1); // Newest is first? Or oldest? Usually 0.
        // Array order: useRecords puts newest first usually "[response.data, ...prev]".
        // So index 0 is newest. Index length-1 is oldest.
        // "First Record" usually means the *first created* (Oldest) or *first in list* (Newest)?
        // Let's assume logical order: Index records.length - 1 (Oldest/First Created).
        if (records.length > 0) setCurrentIndex(records.length - 1);
    };

    const handleLast = () => {
        // Last created (Newest) -> Index 0
        if (records.length > 0) setCurrentIndex(0);
    };

    const handleNext = () => {
        // Next means "newer"? If we are at index i, next is i-1
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handlePrev = () => {
        // Previous means "older"? If we are at index i, prev is i+1
        if (currentIndex < records.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else if (currentIndex === -1 && records.length > 0) {
            // If we are on new, previous goes to newest (0)
            setCurrentIndex(0);
        }
    };

    // Sr No logic
    // If New Record: records.length + 1 (or just empty)
    // If Viewing: records.length - currentIndex (if 0 is newest)
    // Let's just show ID if available, otherwise calc.
    const displaySrNo = currentIndex === -1
        ? (records.length + 1)
        : (records[currentIndex]?.id || (records.length - currentIndex));

    const InputField = ({ label, id, type = "text", ...rest }) => (
        <div className="flex items-center">
            <label htmlFor={id} className="w-28 text-sm text-slate-700 font-normal">{label}:</label>
            <input
                id={id}
                type={type}
                className="flex-1 h-8 px-2 border border-slate-400 rounded-none focus:outline-none focus:border-blue-600 text-sm"
                {...rest}
            />
        </div>
    );

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 bg-white min-h-screen">
            <div className="mb-8 pl-1">
                <h1 className="text-xl font-bold text-slate-800">Crowd Manpower and security services pvt Ltd</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-6">

                    {/* Row 1 */}
                    <div className="flex items-center">
                        <span className="w-28 text-sm text-slate-700 font-normal">Sr No:</span>
                        <span className="font-semibold text-slate-900">{displaySrNo}</span>
                    </div>
                    <InputField label="Name" id="name" {...register("name", { required: true })} />
                    <InputField label="Id" id="customId" {...register("customId")} />
                    <InputField label="Working" id="working" {...register("working")} />

                    {/* Row 2 */}
                    <InputField label="Address" id="address" {...register("address")} />
                    <InputField label="Village" id="village" {...register("village")} />
                    <InputField label="Tehsil" id="tehsil" {...register("tehsil")} />
                    <InputField label="District" id="district" {...register("district")} />

                    {/* Row 3 */}
                    <InputField label="State" id="state" {...register("state")} />
                    <InputField label="Pincode" id="pincode" {...register("pincode")} />
                    <InputField label="DOB" id="dob" placeholder="dd/mm/yyyy" {...register("dob")} />
                    <InputField label="Age" id="age" type="number" {...register("age")} />

                    {/* Row 4 */}
                    <InputField label="Marital Status" id="maritalStatus" {...register("maritalStatus")} />
                    <InputField label="Gender" id="gender" {...register("gender")} />
                    <InputField label="Education" id="education" {...register("education")} />
                    <InputField label="Applied Date" id="appliedDate" {...register("appliedDate")} />
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4 mt-16 pt-8">
                    <button type="submit" className="w-32 h-10 bg-[#4472c4] text-white text-sm font-normal hover:opacity-90 transition-opacity rounded-none">
                        Save Record
                    </button>
                    <button type="button" onClick={handleNewRecord} className="w-32 h-10 bg-[#4472c4] text-white text-sm font-normal hover:opacity-90 transition-opacity rounded-none">
                        New Record
                    </button>
                    <button type="button" onClick={handleFirst} className="w-32 h-10 bg-[#4472c4] text-white text-sm font-normal hover:opacity-90 transition-opacity rounded-none">
                        First Record
                    </button>
                    <button type="button" onClick={handlePrev} className="w-32 h-10 bg-[#4472c4] text-white text-sm font-normal hover:opacity-90 transition-opacity rounded-none">
                        Previous Record
                    </button>
                    <button type="button" onClick={handleNext} className="w-32 h-10 bg-[#4472c4] text-white text-sm font-normal hover:opacity-90 transition-opacity rounded-none">
                        Next Record
                    </button>
                    <button type="button" onClick={handleLast} className="w-32 h-10 bg-[#4472c4] text-white text-sm font-normal hover:opacity-90 transition-opacity rounded-none">
                        Last Record
                    </button>
                    <button type="submit" className="w-32 h-10 bg-[#c00000] text-white text-sm font-normal hover:opacity-90 transition-opacity rounded-none">
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
}
