import BackgroundRemover from '../components/BackgroundRemover';

export default function BackgroundRemovalDemo() {
  return (
    <div
      className="min-h-screen py-16 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/lovable-uploads/pexels-quang-nguyen-vinh-222549-2563129.jpg')",
      }}
    >
      {/* Overlay for readability */}
      <div className="min-h-screen bg-black/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-4">
              Background Removal
            </h1>
            <p className="text-white/80">
              Processing your uploaded character image to remove the background
            </p>
          </div>

          <div className="bg-card/90 backdrop-blur rounded-xl p-6">
            <BackgroundRemover 
              imageUrl="/lovable-uploads/5ad34a27-8598-48e0-8cf3-8c1c9a183db9.png"
              onProcessed={(processedUrl) => {
                console.log('Processed image URL:', processedUrl);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
