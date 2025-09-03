


export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search tasks..."
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '8px',
          border: 'none',
          fontSize: '1rem'
        }}
      />
    </div>
  );
}
