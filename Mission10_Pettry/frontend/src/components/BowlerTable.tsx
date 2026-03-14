import { useEffect, useState } from 'react';

// TypeScript interface matching the API response shape
interface Bowler {
  bowlerID: number;
  bowlerFirstName: string;
  bowlerMiddleInit: string | null;
  bowlerLastName: string;
  teamName: string;
  bowlerAddress: string;
  bowlerCity: string;
  bowlerState: string;
  bowlerZip: string;
  bowlerPhoneNumber: string;
}

// Component that fetches and displays bowler data in a table
function BowlerTable() {
  const [bowlers, setBowlers] = useState<Bowler[]>([]);

  // Fetch bowler data from the API on component load
  useEffect(() => {
    fetch('http://localhost:5242/api/bowler')
      .then((res) => res.json())
      .then((data) => setBowlers(data))
      .catch((err) => console.error('Failed to fetch bowlers:', err));
  }, []);

  // Combines first, middle initial, and last name into a single string
  const formatName = (b: Bowler) => {
    const parts = [b.bowlerFirstName, b.bowlerMiddleInit, b.bowlerLastName].filter(Boolean);
    return parts.join(' ');
  };

  return (
    <div style={{ padding: '20px' }}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          textAlign: 'left',
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#34495e', color: 'white' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Team</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Address</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>City</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>State</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Zip</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {bowlers.map((b) => (
            <tr key={b.bowlerID} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{formatName(b)}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{b.teamName}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{b.bowlerAddress}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{b.bowlerCity}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{b.bowlerState}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{b.bowlerZip}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{b.bowlerPhoneNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BowlerTable;
