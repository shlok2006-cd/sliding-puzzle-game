export default function ImageSelection({ onSelectImage }) {
  const imageOptions = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      name: 'Mountain Landscape'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&h=400&fit=crop',
      name: 'Cute Cat'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop',
      name: 'Nature Scene'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-500">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4 text-white drop-shadow-lg">
          Sliding Puzzle Game
        </h1>
        <p className="text-xl text-white mb-8">Choose an image to start playing</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {imageOptions.map((image) => (
            <div
              key={image.id}
              onClick={() => onSelectImage(image)}
              className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-2xl"
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-xl">
                <img
                  src={image.url}
                  alt={image.name}
                  className="w-64 h-64 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800">{image.name}</h3>
                  <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                    Select
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}