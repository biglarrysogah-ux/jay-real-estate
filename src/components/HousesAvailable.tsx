import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  Trash2, 
  Play, 
  VolumeX, 
  Volume2, 
  Maximize2, 
  Video, 
  Image as ImageIcon, 
  Sparkles, 
  Calendar, 
  X, 
  CheckCircle,
  Clock,
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import { UploadedMedia, Inquiry } from '../types';
import { businessDetails } from '../data';

interface HousesAvailableProps {
  isOwnerMode: boolean;
  onAddInquiry: (inq: Inquiry) => void;
}

// Initial premium media starter package - set to empty to remove all preloaded generated/stock images
const INITIAL_STARTER_MEDIA: UploadedMedia[] = [];

export default function HousesAvailable({ isOwnerMode, onAddInquiry }: HousesAvailableProps) {
  const [mediaList, setMediaList] = useState<UploadedMedia[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<UploadedMedia | null>(null);
  const [bookMedia, setBookMedia] = useState<UploadedMedia | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Booking Form Fields
  const [bookName, setBookName] = useState('');
  const [bookPhone, setBookPhone] = useState('');
  const [bookMessage, setBookMessage] = useState('I am keen on visiting and touring this house in person.');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Load from LocalStorage and sanitize any historical default images
  useEffect(() => {
    try {
      const stored = localStorage.getItem('larry_uploaded_media');
      if (stored) {
        const parsed = JSON.parse(stored) as UploadedMedia[];
        // Remove any historical starter background or unsplash images
        const userUploadedOnly = parsed.filter(media => 
          media && 
          !media.id.startsWith('start-') && 
          !media.url.includes('unsplash.com')
        );
        setMediaList(userUploadedOnly);
        localStorage.setItem('larry_uploaded_media', JSON.stringify(userUploadedOnly));
      } else {
        setMediaList([]);
        localStorage.setItem('larry_uploaded_media', JSON.stringify([]));
      }
    } catch (e) {
      console.error('Error loading media list', e);
      setMediaList([]);
    }
  }, []);

  // Save to LocalStorage
  const saveMediaList = (list: UploadedMedia[]) => {
    setMediaList(list);
    try {
      localStorage.setItem('larry_uploaded_media', JSON.stringify(list));
    } catch (e) {
      console.error('Error saving media list', e);
    }
  };

  // Helper: Convert File to base64 string
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  // Handle uploading files
  const handleFiles = async (files: FileList) => {
    const newMedia: UploadedMedia[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isVideo = file.type.startsWith('video/');
      const isImg = file.type.startsWith('image/');
      
      if (!isVideo && !isImg) {
        alert('Please select only images or video files.');
        return;
      }

      try {
        const base64Url = await fileToBase64(file);
        
        // Clean default title from filename without extension
        const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, ' ');
        const capitalizedName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);

        newMedia.push({
          id: `up-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          url: base64Url,
          type: isVideo ? 'video' : 'image',
          name: capitalizedName || 'Pristine House View',
          uploadedAt: new Date().toISOString().split('T')[0]
        });
      } catch (err) {
        console.error('Failed to convert file', err);
      }
    }

    if (newMedia.length > 0) {
      const updated = [...newMedia, ...mediaList];
      saveMediaList(updated);
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  // Delete uploaded file handler
  const handleDeleteMedia = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering lightbox opener
    const filtered = mediaList.filter(item => item.id !== id);
    saveMediaList(filtered);
    if (selectedMedia?.id === id) {
      setSelectedMedia(null);
    }
  };

  // Trigger Booking Tour Submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookName || !bookPhone) return;

    const inq: Inquiry = {
      name: bookName,
      phone: bookPhone,
      email: '',
      message: bookMessage,
      propertyTitle: bookMedia?.name || 'Available Luxury House View',
      date: new Date().toLocaleDateString()
    };

    onAddInquiry(inq);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookMedia(null);
      setBookName('');
      setBookPhone('');
    }, 2800);
  };

  return (
    <section className="min-h-screen pt-32 pb-24 bg-neutral-950 relative">
      {/* Dynamic Background Noise Decorator */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-gold-400/[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-400/5 border border-gold-400/10 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-3xs uppercase tracking-widest font-mono text-neutral-300 font-bold">
              Real-Time Dynamic Portfolio
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-white leading-tight">
            Houses <span className="text-gold-400 italic">Available</span>
          </h1>
          <div className="h-[2px] w-24 bg-gold-400 mx-auto" />
          <p className="text-sm md:text-base text-neutral-300 font-sans leading-relaxed max-w-xl mx-auto font-light">
            Browse authentic pictures and video walkthroughs directly uploaded and verified by Larry Real Estate. No disputed bounds, only direct verified prestige.
          </p>
        </div>

        {/* OWNER DIRECT UPLOAD CENTER */}
        {isOwnerMode && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/20 p-8 rounded-2xl relative shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-3 bg-amber-500/10 border-l border-b border-amber-500/20 text-amber-400 font-mono text-[9px] uppercase tracking-widest font-black rounded-bl-xl flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              Owner Desk Panel Active
            </div>

            <h3 className="text-base font-serif font-black text-white uppercase tracking-widest mb-2 flex items-center gap-2">
              <span>Upload House Photos or Videos</span>
            </h3>
            <p className="text-xs text-neutral-400 mb-6 font-sans">
              Drag and drop MP4 videos or high-res photographs directly from your computer workspace or tap the cloud field. Supported formats: .mp4, .mov, .jpg, .png.
            </p>

            {/* Drag Zone */}
            <div
              onDragEnter={onDrag}
              onDragOver={onDrag}
              onDragLeave={onDrag}
              onDrop={onDrop}
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                dragActive 
                  ? 'border-gold bg-gold-400/5 scale-[0.99]' 
                  : 'border-neutral-800 hover:border-neutral-700 bg-neutral-955'
              }`}
            >
              <input
                id="house-media-file"
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleFileInput}
                className="hidden"
              />
              <label htmlFor="house-media-file" className="cursor-pointer block space-y-4">
                <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-gold-400 flex items-center justify-center mx-auto transition-transform group-hover:scale-110">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-sans font-bold text-white uppercase tracking-wider">
                    Drag Files Here or <span className="text-gold">Browse Files</span>
                  </p>
                  <p className="text-3xs text-neutral-500 uppercase tracking-widest font-mono mt-1">
                    Hold CMD/Ctrl to select multiple high-quality materials
                  </p>
                </div>
              </label>
            </div>
          </motion.div>
        )}

        {/* GALLERIES / UPLOADED MEDIA GRID */}
        {mediaList.length === 0 ? (
          <div className="text-center py-24 border border-neutral-900 bg-neutral-900/10 rounded-2xl">
            <ImageIcon className="w-12 h-12 text-neutral-700 mx-auto mb-4 stroke-[1.25]" />
            <h3 className="text-base font-serif text-white tracking-widest uppercase">No Available Media Listed</h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto mt-2 font-sans">
              No photos or videos are published currently. {isOwnerMode ? "Upload files above to instantly show them on the available list." : "Please ask director Larry to upload active site views."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {mediaList.map((media) => (
                <motion.div
                  key={media.id}
                  layoutId={`media-container-${media.id}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.4 }}
                  className="bg-neutral-900/40 border border-neutral-900 hover:border-neutral-800 hover:shadow-2xl rounded-xl overflow-hidden relative group cursor-pointer flex flex-col justify-between"
                  onClick={() => setSelectedMedia(media)}
                >
                  
                  {/* Media Frame wrapper */}
                  <div className="aspect-[4/3] bg-neutral-950 w-full relative overflow-hidden flex items-center justify-center">
                    
                    {media.type === 'video' ? (
                      <div className="w-full h-full relative">
                        {/* Custom video loops */}
                        <video
                          src={media.url}
                          muted
                          autoPlay
                          loop
                          playsInline
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-white/5 text-[9px] font-mono uppercase tracking-widest text-gold-400 flex items-center gap-1">
                          <Video className="w-3 h-3" />
                          Video walk-through
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full relative">
                        <img
                          src={media.url}
                          alt={media.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-white/5 text-[9px] font-mono uppercase tracking-widest text-gold-400 flex items-center gap-1">
                          <ImageIcon className="w-3 h-3" />
                          Photo Asset
                        </div>
                      </div>
                    )}

                    {/* Hover Inspect Indicator */}
                    <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <div className="bg-gold-400 text-neutral-950 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1 shadow-lg pointer-events-auto">
                        <Maximize2 className="w-3.5 h-3.5" />
                        Inspect Details
                      </div>
                    </div>

                    {/* Owner Action Delete Button */}
                    {isOwnerMode && (
                      <button
                        onClick={(e) => handleDeleteMedia(media.id, e)}
                        className="absolute bottom-3 right-3 p-2 bg-rose-950/90 hover:bg-rose-900 border border-rose-800 text-rose-200 hover:text-white rounded-lg transition-transform hover:scale-105 z-20 shadow-xl"
                        title="Delete this view permanently"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Caption & Booking Info Details */}
                  <div className="p-5 space-y-3 bg-gradient-to-t from-neutral-950/80 to-neutral-900/20">
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif text-lg font-black text-white group-hover:text-gold-400 transition-colors">
                        {media.name}
                      </h4>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] font-mono text-neutral-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-gold-400" />
                        Uploaded {media.uploadedAt}
                      </span>
                      <span className="h-3 w-[1px] bg-white/10" />
                      <span className="text-emerald-500 uppercase tracking-widest font-black">
                        Direct Listing
                      </span>
                    </div>

                    <div className="pt-2 flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setBookMedia(media);
                        }}
                        className="w-full text-center py-2.5 bg-neutral-900 hover:bg-gold hover:text-neutral-950 border border-neutral-800 hover:border-gold rounded-lg text-3xs font-mono font-bold uppercase tracking-widest transition-all"
                      >
                        Book Direct tour
                      </button>
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* LIGHTBOX MODAL WITH AUTOPLAY & DESCRIPTION DISPLAY */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedMedia(null)}
          >
            <motion.div
              layoutId={`media-container-${selectedMedia.id}`}
              className="bg-neutral-905 border border-neutral-800 max-w-4xl w-full p-4 rounded-2xl relative shadow-2xl flex flex-col md:flex-row gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Icon */}
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute -top-12 md:top-4 right-2 md:right-4 p-2 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white rounded-full z-40 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Large Media Content Frame */}
              <div className="flex-1 aspect-video bg-neutral-950 rounded-xl overflow-hidden relative flex items-center justify-center">
                {selectedMedia.type === 'video' ? (
                  <div className="w-full h-full relative">
                    <video
                      src={selectedMedia.url}
                      controls
                      autoPlay
                      loop
                      muted={isMuted}
                      className="w-full h-full object-contain"
                    />
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="absolute bottom-4 right-4 p-2.5 bg-black/70 border border-white/10 text-white rounded-full hover:scale-105 transition-transform"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                ) : (
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.name}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              {/* Sidebar Booking Detail overlay inside lightbox */}
              <div className="w-full md:w-80 flex flex-col justify-between py-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] bg-gold-400/10 border border-gold-400/20 text-gold-400 px-2 py-0.5 rounded font-mono uppercase tracking-widest font-black">
                      {selectedMedia.type === 'video' ? 'VIDEO PREVIEW' : 'STILL PHOTOGRAPHY'}
                    </span>
                    <h3 className="font-serif text-2xl font-black text-white">
                      {selectedMedia.name}
                    </h3>
                  </div>

                  <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                    This house asset has been fully verified. Structure is cleared has no legal dispute. Ready for immediate move-in and custom inspection tours.
                  </p>

                  <div className="space-y-2.5 border-t border-neutral-800/80 pt-4 text-xs font-mono text-neutral-400">
                    <p className="flex justify-between">
                      <span className="text-neutral-500">Uploader:</span>
                      <span className="text-white">Larry Real Estate Co.</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-neutral-500">Inspection Status:</span>
                      <span className="text-emerald-500 font-bold">Open for Tours</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-neutral-500">Vetting Code:</span>
                      <span className="text-white">LRE-OK-2026</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-neutral-800/80">
                  <button
                    onClick={() => {
                      setBookMedia(selectedMedia);
                      setSelectedMedia(null);
                    }}
                    className="w-full py-3 bg-gold hover:bg-gold-500 text-neutral-950 font-sans text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg text-center"
                  >
                    Request Inspection tour
                  </button>
                  <a
                    href={`${businessDetails.whatsappUrl}?text=Hello%20Larry,%20I'm%20interested%20in%20inspecting%20the%20house%20asset:%20${encodeURIComponent(selectedMedia.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800/80 hover:border-emerald-500/20 text-white rounded-xl text-center text-xs font-sans font-bold uppercase tracking-wider block"
                  >
                    Query Agent on WhatsApp
                  </a>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOUR SCHEDULER MODAL */}
      <AnimatePresence>
        {bookMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl w-full max-w-md relative"
            >
              <button
                onClick={() => setBookMedia(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full border border-neutral-800 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center text-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-black text-white uppercase tracking-widest">
                  Schedule Tour
                </h3>
                <p className="text-xs text-neutral-400 max-w-xs font-sans">
                  Booking physical tour for: <span className="text-gold font-bold">{bookMedia.name}</span>. Larry will receive this request instantly.
                </p>
              </div>

              {bookingSuccess ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h4 className="font-serif font-bold text-white text-base">Booking Sent!</h4>
                  <p className="text-xs text-neutral-400 font-sans max-w-xs mx-auto">
                    Your luxury walkthrough scheduler has been enqueued. Larry will contact you directly on phone or WhatsApp. Thank you!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Samuel Boateng"
                      value={bookName}
                      onChange={(e) => setBookName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:ring-0 transition-all font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 054 699 5134"
                      value={bookPhone}
                      onChange={(e) => setBookPhone(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:ring-0 transition-all font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      Special Note (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={bookMessage}
                      onChange={(e) => setBookMessage(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:ring-0 transition-all font-sans resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gold hover:bg-gold-500 text-neutral-950 rounded-lg text-xs font-mono font-bold uppercase tracking-widest transition-all shadow-lg"
                  >
                    Confirm Tour Appointment
                  </button>
                </form>
              )}

              <div className="mt-4 border-t border-neutral-800/80 pt-4 flex justify-between text-[10px] font-mono text-neutral-500">
                <span>Immediate scheduling queue</span>
                <span className="text-emerald-500">WhatsApp Alert Sync</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
