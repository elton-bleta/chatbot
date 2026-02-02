import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';

function App() {
   const [message, setMessage] = useState('');

   useEffect(() => {
      fetch('/api/hello')
         .then((response) => response.json())
         .then((data) => setMessage(data.message))
         .catch((error) => console.error('Error fetching message:', error));
   }, []);

   return (
      <div className="p-4">
         <h1 className="text-2xl font-bold">{message || 'Loading...'}</h1>
         <Button onClick={() => alert('Button clicked! 1:53:47')}>
            Click Me
         </Button>
      </div>
   );
}

export default App;
