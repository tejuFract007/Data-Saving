import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DataEntryForm } from './components/DataEntryForm';
import { RecordList } from './components/RecordList';
import { useRecords } from './hooks/useRecords';

function App() {
  const { records, addRecord, deleteRecord } = useRecords();

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<DataEntryForm onSave={addRecord} records={records} />} />
          <Route path="/records" element={<RecordList records={records} onDelete={deleteRecord} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
