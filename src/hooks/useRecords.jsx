import { useState, useEffect } from 'react';
import axios from 'axios';

// API Configuration
const API_URL = import.meta.env.PROD
    ? '/api/records'
    : 'http://localhost:5000/api/records';

export function useRecords() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch records on mount
    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            const response = await axios.get(API_URL);
            setRecords(response.data);
        } catch (err) {
            setError(err.message);
            console.error("Failed to fetch records:", err);
        } finally {
            setLoading(false);
        }
    };

    const addRecord = async (recordData) => {
        try {
            const response = await axios.post(API_URL, recordData);
            setRecords(prev => [response.data, ...prev]);
            return response.data;
        } catch (err) {
            console.error("Failed to add record:", err);
            throw err;
        }
    };

    const deleteRecord = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            setRecords(prev => prev.filter(r => r.id !== id));
        } catch (err) {
            console.error("Failed to delete record:", err);
            throw err;
        }
    };

    return { records, addRecord, deleteRecord, loading, error };
}
