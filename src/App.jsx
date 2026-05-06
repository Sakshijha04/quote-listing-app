import { useState, useEffect } from 'react'


function App() {
  const [data, setData] = useState({});
  const [error, setError] = useState('');
  const [isLoading, setIsloading] = useState(false)
  const url = 'https://api.freeapi.app/api/v1/public/quotes';
  const options = { method: 'GET', headers: { accept: 'application/json'}};
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsloading(true);
        const res = await fetch(url,options);
        const data = await res.json();
        console.log("API DATA:", data);
        setData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsloading(false);
      }
    };

    fetchData();
  }, []);
  if(isLoading){
    return(
      <div className='flex justify-center items-center text-4xl text-white'>
          <p>Loading...</p>
      </div>
    )
  }
  if(error){
    return(
      <div className='flex justify-center items-center text-4xl text-red'>
          <p>{error.message}</p>
      </div>
    )

  }
 const quotes = data?.data?.data || [];

return (
  <div className="p-4 flex flex-col gap-4">
    <h1 className="text-3xl font-bold text-orange-600 mb-6">
      Quotes Listing App
    </h1>
    {quotes.map((quote) => (
      <div
        key={quote.id}
        className="border rounded-lg p-4 bg-white shadow-sm"
      >
        {/* Content */}
        <p className="text-gray-800 font-medium">
          "{quote.content}"
        </p>

        {/* Author */}
        <p className="text-sm text-gray-600 mt-2">
          <span className="font-semibold">Author:</span> {quote.author}
        </p>

        {/* Author Slug */}
        <p className="text-xs text-gray-500">
          <span className="font-semibold">Slug:</span> {quote.authorSlug}
        </p>

        {/* Tags */}
        <p className="text-xs text-blue-500 mt-1">
          <span className="font-semibold">Tags:</span>{" "}
          {quote.tags.length > 0 ? quote.tags.join(", ") : "None"}
        </p>

        {/* Length */}
        <p className="text-xs text-gray-500">
          <span className="font-semibold">Length:</span> {quote.length}
        </p>

        {/* Dates */}
        <p className="text-xs text-gray-500">
          <span className="font-semibold">Added:</span> {quote.dateAdded}
        </p>
        <p className="text-xs text-gray-500">
          <span className="font-semibold">Modified:</span> {quote.dateModified}
        </p>

        
      </div>
    ))}
  </div>
);
}

export default App
