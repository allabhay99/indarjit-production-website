import React, { useState } from 'react';
import { Sparkles, Compass, Loader2, Clock, CheckCircle, Send } from 'lucide-react';

interface AiPlannerProps {
  onSuccess: (planName: string) => void;
}

export default function AiPlanner({ onSuccess }: AiPlannerProps) {
  const [aiName, setAiName] = useState('');
  const [aiPhone, setAiPhone] = useState('');
  const [aiType, setAiType] = useState('Wedding');
  const [aiGuests, setAiGuests] = useState('100 - 300');
  const [aiBudget, setAiBudget] = useState('10 - 25 Lakhs');
  const [aiVision, setAiVision] = useState('');
  const [aiPlanning, setAiPlanning] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);
  const [activeAiTab, setActiveAiTab] = useState<'concept' | 'decor' | 'timeline'>('concept');

  const generateMockProposal = (name: string, type: string, guests: string, budget: string, vision: string) => {
    let themeName = "The Royal Heritage Curation";
    let tagline = "An exquisite echo of Mysuru’s majestic history and grand legacy.";
    let concept = `Transforming your venue into a royal court. Curated specifically for ${name}, we will feature hand-crafted double-border silk drapes from Mysuru, heavy brass urli vessels filled with fresh local lotus blossoms, and ambient warm candlelighting casting long shadows across majestic heritage columns.`;
    let decorSuggestions = [
      "Grand arch entrance inspired by the Mysuru Palace gates with marigold & white jasmine weaves",
      "Prestige seating featuring crimson velvet cushions and carved teakwood royal chairs",
      "Majestic centerpieces with antique brass deepas, floating lotus blossoms, and aromatic incense",
      "Bespoke photo backdrop displaying hand-painted Karnataka motifs and golden leaf foil frames"
    ];
    let gastronomy = [
      "Traditional welcome elaneer (fresh tender coconut water infused with cardamoms)",
      "Grand authentic South Indian feast served on fresh plantain leaves",
      "Rich local signature desserts: hot Mysuru Pak and aromatic saffron-infused Kheer",
      "Premium filter coffee counter with live roasting and traditional brass pouring mugs"
    ];
    let budgetBreakdown = [
      { category: "Royal Stage & Floristry", percentage: 40, detail: "Hand-crafted mandap, dense fresh flower weaves, and premium brass ornament sets." },
      { category: "Lighting & Royal AV", percentage: 20, detail: "Warm golden stage ambient lights, high-end acoustic systems, and dynamic projection mapping." },
      { category: "Catering & Hospitality", percentage: 25, detail: "Premium royal banquet service with authentic local hospitality and heritage layout." },
      { category: "Coordination & Directing", percentage: 15, detail: "On-site creative director, vendor scheduling, and frictionless wedding sequence execution." }
    ];
    let planningTimeline = [
      "Week 1: Curated Venue Visit & Space Mapping",
      "Week 2: Custom Floral & Color Selection",
      "Week 3: Final Gastronomy Tasting Session",
      "Day of Event: Full Seamless Orchestration"
    ];

    if (type === 'Corporate Event' || type === 'Corporate') {
      themeName = "The Sovereign Prestige Gala";
      tagline = "Sophisticated modernity integrated with royal banqueting traditions.";
      concept = `An elite corporate celebration customized for ${name}. Combining advanced holographic stage elements with classic gold-and-black styling to build an atmosphere of deep trust, premium achievements, and monumental milestones.`;
      decorSuggestions = [
        "Sleek geometric entrance corridor with golden laser-cut metallic frames and warm LED tracks",
        "Sovereign award podium backed by high-resolution LED screens displaying heritage patterns",
        "Executive dining tables styled with black linen, gold charges plates, and white rose floral runners",
        "Branded media wall featuring custom embossed company emblems in golden leaf relief"
      ];
      gastronomy = [
        "Artisan fusion beverages and delicate saffron-sprinkled mocktails",
        "Premium multi-cuisine buffet featuring royal heritage recipes and contemporary presentations",
        "Gourmet confectionery board with custom-branded dark chocolate truffles",
        "Premium single-origin artisanal coffee bar with expert live baristas"
      ];
      budgetBreakdown = [
        { category: "Stage Craft & Custom AV", percentage: 45, detail: "High-definition LED backdrops, surround sound acoustics, and professional stage building." },
        { category: "Sovereign Styling & Branding", percentage: 20, detail: "Custom corporate signs, golden accents, premium upholstery, and awards design." },
        { category: "Premium Hospitality", percentage: 20, detail: "Curated multi-course buffet dining, professional hosts, and premium seating arrangements." },
        { category: "Event Coordination", percentage: 15, detail: "Strict minute-to-minute schedule management, tech rehearsals, and full crew direction." }
      ];
      planningTimeline = [
        "Week 1: Content & Screen Media Asset Approval",
        "Week 2: Full Venue Spatial & Acoustic Analysis",
        "Week 3: Technical Stage Rehearsals & Final Cue Runs",
        "Day of Event: Flawless VIP & Awards Execution"
      ];
    } else if (type === 'Alumni Reunion' || type === 'Alumni') {
      themeName = "The Nostalgic Golden Leaf Reunion";
      tagline = "Reconnecting souls, reviving grand memories, celebrating shared paths.";
      concept = `A warm, welcoming, and deeply nostalgic celebration honoring the shared histories of old colleagues and friends of ${name}. Styled with rich archival photo walls, historical memorabilia corners, and soft candlelit banquets that evoke a comfortable, timeless luxury.`;
      decorSuggestions = [
        "Heritage memories walkway displaying glowing vintage polaroids, class schedules, and past achievements",
        "Comfortable lounge seating areas styled with rich, soft plush velvet sofas and retro brass lamps",
        "Grand group-photo pavilion framed by dense cascading white orchids and soft ivy vines",
        "Custom timeline board tracking notable milestones from the graduation year to today"
      ];
      gastronomy = [
        "Nostalgic mocktails named after historic local campus landmarks and secret local hangouts",
        "Authentic Karnataka feast featuring classic regional dishes and sweet delights",
        "Delectable traditional filter kaapi and customized local savories",
        "Midnight hot badam milk and heritage sweet boxes to take home"
      ];
      budgetBreakdown = [
        { category: "Nostalgic Exhibits & Decor", percentage: 35, detail: "Archive displays, heritage photo walkway framing, and comfortable luxury lounge building." },
        { category: "Keepsake Memorabilia", percentage: 25, detail: "Customized golden crest yearbooks, personalized alumni gifts, and custom photobooks." },
        { category: "Bespoke Buffet & Kaapi", percentage: 25, detail: "Multi-course nostalgic regional banquet, sweet boxes, and active live beverage stations." },
        { category: "Multimedia & Live Stream", percentage: 15, detail: "Live global broadcast links, interactive alumni mic setup, and highlight reel filming." }
      ];
      planningTimeline = [
        "Week 1: Memorabilia & Photo Asset Aggregation",
        "Week 2: Guest Registration & Global Stream Setup",
        "Week 3: Menu Customization & Gift Wrapping",
        "Day of Event: Warm Nostalgic Reunion Orchestration"
      ];
    } else if (type === 'Cultural Event' || type === 'Cultural') {
      themeName = "The Classical Silk & Deepa Festival";
      tagline = "A grand tribute to the divine art, music, and royal drapes of Karnataka.";
      concept = `A deeply cultural stage designed for artistic performance and sensory immersion, custom crafted for ${name}. Adorned with heavy Mysore silk drapes in deep maroon and golden tones, towering brass deepas with organic sesame oil lamps, and fragrant jasmine garlands cascading from hand-carved pillars.`;
      decorSuggestions = [
        "Temple-style performance stage framed by intricate double-tiered wooden carvings and red silk arches",
        "Pathways illuminated by rows of authentic hand-polished brass deepas and warm oil lamps",
        "Aromatic entry thresholds filled with heavy garlands of local chamanti, rose, and jasmine drapes",
        "VIP floor seating area styled with authentic woven grass mats, silk pillows, and rose petals"
      ];
      gastronomy = [
        "Refreshing cardamom-infused panaka (traditional herbal jaggery coolant) and raw mango slices",
        "Authentic multi-course temple style feast served traditionally on hand-cut banana leaves",
        "Signature hot Holige (sweet stuffed flatbread) drizzled with pure warm ghee",
        "Traditional hot spiced milk and digestive herbal herbal drinks"
      ];
      budgetBreakdown = [
        { category: "Performance Stage Craft", percentage: 40, detail: "Teakwood styling, heavy silk drapes, traditional wood carvings, and floral framing." },
        { category: "Acoustics & Lighting", percentage: 25, detail: "Surround instrument microphones, deep golden spotlights, and oil lamp setups." },
        { category: "Heritage Gastronomy", percentage: 20, detail: "Traditional banana-leaf catering service, regional masterchefs, and fresh ingredients." },
        { category: "Artist & Show Direction", percentage: 15, detail: "Artist hospitality, stage scheduling, and traditional announcer coordination." }
      ];
      planningTimeline = [
        "Week 1: Sound Engineering & Stage Size Planning",
        "Week 2: Artist Hospitality & Instrument Sourcing",
        "Week 3: Flower Sourcing & Ghee Sweet Preparations",
        "Day of Event: Soulful Performing Art Presentation"
      ];
    } else if (type === 'Private Celebration' || type === 'Private') {
      themeName = "The Enchanted Chandelier Garden";
      tagline = "Intimate luxury, starlit dining, personalized memory-making.";
      concept = `Designed for close family and lifelong friends of ${name}. A secret garden style setup featuring glowing glass chandeliers suspended from overhead tree branches, paths illuminated by floating water candles, and individual velvet tables styled with heavy fresh rose centerpieces.`;
      decorSuggestions = [
        "Fairy-light canopy roof casting an ambient golden starlight glow across all tables",
        "Floating floral rings and heavy glass candle vases placed on natural garden water bodies",
        "Bespoke dessert and champagne bar styled with vintage brass stands and fresh orchids",
        "Handmade leather-bound guest wish-book set next to an antique typewriter station"
      ];
      gastronomy = [
        "Signature sparkling fruit-infused mocktails and handmade chocolate-covered strawberries",
        "Custom personalized 4-course sit-down dinner with fine local ingredients",
        "Artisanal multi-tiered milestone cake styled with edible gold leaf and fresh organic roses",
        "Premium dessert buffet and digestif bar"
      ];
      budgetBreakdown = [
        { category: "Garden Lighting & Canopy", percentage: 40, detail: "Chandelier installations, fairy-light drapes, and floating candle styling." },
        { category: "Floristry & Backdrops", percentage: 25, detail: "Fresh red roses, orchids, delicate table runner florals, and photo corners." },
        { category: "Sit-down Dinner Curation", percentage: 20, detail: "Custom multi-course dinner service, customized menu cards, and dedicated servers." },
        { category: "Entertainment & Sound", percentage: 15, detail: "Acoustic live guitarist/violinist, retro microphone, and sound mixing." }
      ];
      planningTimeline = [
        "Week 1: Theme Choice & Chandelier Weight Mapping",
        "Week 2: Personalized Menu & Seating Map Drafts",
        "Week 3: Musician Playlist Review & Cake Tasting",
        "Day of Event: Intimate Magical Celebration"
      ];
    }

    if (vision && vision.trim().length > 5) {
      concept += ` Driven by your unique dream vision: "${vision}", our creative director will customize elements to blend seamlessly with this foundation.`;
    }

    return {
      themeName,
      tagline,
      concept,
      decorSuggestions,
      gastronomy,
      budgetBreakdown,
      planningTimeline
    };
  };

  const handleAiPlanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiName.trim() || !aiPhone.trim() || !aiVision.trim()) {
      alert("Please share your name, phone, and dream event vision so our planners can craft a custom proposal.");
      return;
    }
    setAiPlanning(true);
    setAiResult(null);
    
    // Simulate high-fidelity AI calculation delay
    setTimeout(() => {
      const generatedPlan = generateMockProposal(aiName, aiType, aiGuests, aiBudget, aiVision);
      setAiResult(generatedPlan);
      setActiveAiTab('concept');
      setAiPlanning(false);
    }, 1500);
  };

  const handleReserveWithAiPlan = async () => {
    if (!aiResult) return;
    
    try {
      const newInquiry = {
        id: 'ai-' + Date.now(),
        timestamp: new Date().toISOString(),
        status: 'pending' as const,
        name: aiName,
        phone: aiPhone,
        eventType: aiType,
        guestCount: aiGuests,
        budget: aiBudget,
        vision: `[AI Generated Theme: ${aiResult.themeName}] direct details: ${aiVision}`,
        aiPlanned: true,
        aiThemeName: aiResult.themeName
      };

      // Read current state from localStorage or fallback
      let currentDb: any = { inquiries: [] };
      const local = localStorage.getItem('indrajith_db_v2');
      if (local) {
        try {
          currentDb = JSON.parse(local);
        } catch (e) {}
      }
      if (!currentDb.inquiries) currentDb.inquiries = [];
      
      currentDb.inquiries = [newInquiry, ...currentDb.inquiries];
      localStorage.setItem('indrajith_db_v2', JSON.stringify(currentDb));

      onSuccess(aiResult.themeName);
      
      // Reset local states
      setAiResult(null);
      setAiName('');
      setAiPhone('');
      setAiVision('');
    } catch (err) {
      console.error(err);
      alert("Could not register inquiry. Please try again.");
    }
  };

  return (
    <section id="planner" className="py-24 px-6 relative bg-gradient-to-b from-stone-950 to-[#07020d] overflow-hidden border-t border-[#d4af37]/10 bg-mysuru-silk">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-red-900 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.3em] text-[#d4af37] uppercase font-bold block mb-3">AI EVENT ARCHITECT</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#f8f2e2]">
            Bespoke <span className="font-serif italic text-[#d4af37]">AI Event Proposal</span> Generator
          </h2>
          <p className="text-[#9b8fa8] text-xs sm:text-sm font-light mt-4 leading-relaxed">
            Co-create with the Lead Creative Director. Provide your criteria and vision below, and receive a beautifully themed design proposal with customized color palettes, flower lists, and budget breakdowns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Section */}
          <div className="lg:col-span-5 bg-black/60 border border-[#d4af37]/15 p-8 rounded-2xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
            
            <h3 className="font-serif text-lg text-[#f8f2e2] mb-6 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#d4af37]" /> Describe Your Dream Occasion
            </h3>

            <form onSubmit={handleAiPlanSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase font-bold text-[#9b8fa8] mb-2">YOUR NAME</label>
                <input 
                  type="text" 
                  value={aiName}
                  onChange={(e) => setAiName(e.target.value)}
                  placeholder="Srinivas Murthy" 
                  className="w-full bg-[#11071c] border border-[#d4af37]/20 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 placeholder-stone-600 outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase font-bold text-[#9b8fa8] mb-2">PHONE NUMBER</label>
                <input 
                  type="tel" 
                  value={aiPhone}
                  onChange={(e) => setAiPhone(e.target.value)}
                  placeholder="+91 99648 76106" 
                  className="w-full bg-[#11071c] border border-[#d4af37]/20 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 placeholder-stone-600 outline-none transition-colors duration-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase font-bold text-[#9b8fa8] mb-2">EVENT TYPE</label>
                  <select 
                    value={aiType}
                    onChange={(e) => setAiType(e.target.value)}
                    className="w-full bg-[#11071c] border border-[#d4af37]/20 focus:border-[#d4af37] rounded-lg py-3 px-3 text-xs text-stone-200 outline-none transition-colors duration-300"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Alumni Reunion">Alumni Reunion</option>
                    <option value="Cultural Event">Cultural Event</option>
                    <option value="Private Celebration">Private Celebration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase font-bold text-[#9b8fa8] mb-2">GUESTS</label>
                  <select 
                    value={aiGuests}
                    onChange={(e) => setAiGuests(e.target.value)}
                    className="w-full bg-[#11071c] border border-[#d4af37]/20 focus:border-[#d4af37] rounded-lg py-3 px-3 text-xs text-stone-200 outline-none transition-colors duration-300"
                  >
                    <option value="Under 100">Under 100</option>
                    <option value="100 - 300">100 - 300</option>
                    <option value="300 - 600">300 - 600</option>
                    <option value="600+ guests">600+ Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase font-bold text-[#9b8fa8] mb-2">BUDGET RANGE</label>
                <select 
                  value={aiBudget}
                  onChange={(e) => setAiBudget(e.target.value)}
                  className="w-full bg-[#11071c] border border-[#d4af37]/20 focus:border-[#d4af37] rounded-lg py-3 px-3 text-xs text-stone-200 outline-none transition-colors duration-300"
                >
                  <option value="2 - 5 Lakhs">2 - 5 Lakhs</option>
                  <option value="5 - 10 Lakhs">5 - 10 Lakhs</option>
                  <option value="10 - 25 Lakhs">10 - 25 Lakhs</option>
                  <option value="25+ Lakhs Luxury Curation">25+ Lakhs Luxury Curation</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase font-bold text-[#9b8fa8] mb-2">TELL US YOUR DREAM VISION</label>
                <textarea 
                  value={aiVision}
                  onChange={(e) => setAiVision(e.target.value)}
                  rows={4}
                  placeholder="e.g. Traditional wedding with red roses, brass lamps, heavy gold floral hangings, and a grand entrance with traditional Mysuru heritage-style gates..." 
                  className="w-full bg-[#11071c] border border-[#d4af37]/20 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 placeholder-stone-700 outline-none resize-none transition-colors duration-300"
                />
              </div>

              <button 
                type="submit" 
                disabled={aiPlanning}
                className="w-full py-4 rounded-lg bg-gradient-to-r from-[#d4af37] via-[#e8c96a] to-[#d4af37] text-[#07020d] text-xs font-bold tracking-[0.2em] uppercase hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
              >
                {aiPlanning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#07020d]" />
                    Co-designing Theme...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#07020d]" />
                    Generate AI Design Proposal
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Outputs Section */}
          <div className="lg:col-span-7 bg-[#11071c]/40 border border-[#d4af37]/15 p-8 rounded-2xl backdrop-blur-md min-h-[480px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/5 to-transparent rounded-full pointer-events-none"></div>
            
            {!aiResult && !aiPlanning && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 rounded-full border border-[#d4af37]/25 flex items-center justify-center bg-[#d4af37]/5 mb-6">
                  <Sparkles className="w-7 h-7 text-[#d4af37] animate-pulse" />
                </div>
                <h4 className="font-serif text-xl text-[#f8f2e2] mb-2 tracking-wide">Interactive Canvas</h4>
                <p className="text-xs text-[#9b8fa8] max-w-sm font-light leading-relaxed">
                  Provide your design requirements on the left, and watch our AI instantly create an exquisite wedding theme proposal curated specifically for you.
                </p>
              </div>
            )}

            {aiPlanning && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <Loader2 className="w-10 h-10 animate-spin text-[#d4af37] mb-6" />
                <h4 className="font-serif text-xl text-[#f8f2e2] mb-2 animate-pulse tracking-wide">Assembling Creative Council</h4>
                <p className="text-xs text-[#9b8fa8] max-w-sm font-light leading-relaxed">
                  Combining Mysuru silk drapes, selecting floral arrangements, calculating logistics, and refining custom palettes for you...
                </p>
              </div>
            )}

            {aiResult && (
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="border-b border-[#d4af37]/15 pb-6 mb-6">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                      <span className="text-[10px] tracking-[0.2em] font-bold text-[#d4af37] uppercase">
                        HERITAGE MOOD BOARD PROPOSAL
                      </span>
                      <span className="px-2.5 py-1 text-[9px] font-bold tracking-wider rounded bg-stone-900 border border-[#d4af37]/25 text-[#d4af37]">
                        INDRAJITH PRODUCTIONS
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f8f2e2] tracking-wide">
                      {aiResult.themeName}
                    </h4>
                    <p className="text-xs text-[#e8c96a] italic mt-1 font-light tracking-wider">
                      "{aiResult.tagline}"
                    </p>
                  </div>

                  <div className="flex gap-2 mb-6 border-b border-stone-900 pb-3 flex-wrap">
                    <button 
                      onClick={() => setActiveAiTab('concept')}
                      className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase transition-all duration-300 ${activeAiTab === 'concept' ? 'bg-[#d4af37] text-[#07020d] font-semibold' : 'text-[#9b8fa8] hover:text-[#f8f2e2] hover:bg-stone-900/50'}`}
                    >
                      Core Concept
                    </button>
                    <button 
                      onClick={() => setActiveAiTab('decor')}
                      className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase transition-all duration-300 ${activeAiTab === 'decor' ? 'bg-[#d4af37] text-[#07020d] font-semibold' : 'text-[#9b8fa8] hover:text-[#f8f2e2] hover:bg-stone-900/50'}`}
                    >
                      Decor & Feast
                    </button>
                    <button 
                      onClick={() => setActiveAiTab('timeline')}
                      className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase transition-all duration-300 ${activeAiTab === 'timeline' ? 'bg-[#d4af37] text-[#07020d] font-semibold' : 'text-[#9b8fa8] hover:text-[#f8f2e2] hover:bg-stone-900/50'}`}
                    >
                      Timeline & Budget
                    </button>
                  </div>

                  <div className="space-y-5 min-h-[200px]">
                    {activeAiTab === 'concept' && (
                      <div className="space-y-4">
                        <div className="bg-[#0d0717]/60 p-5 rounded-xl border border-[#d4af37]/10">
                          <span className="block text-[9px] tracking-[0.2em] font-bold text-[#d4af37] uppercase mb-2">DESIGN DIRECTION</span>
                          <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                            {aiResult.concept}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeAiTab === 'decor' && (
                      <div className="space-y-4">
                        <div>
                          <span className="block text-[9px] tracking-[0.2em] font-bold text-[#d4af37] uppercase mb-2">CURATED FLORISTRY & BACKDROP</span>
                          <ul className="space-y-2">
                            {aiResult.decorSuggestions?.map((item: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-300 font-light">
                                <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-1.5 flex-shrink-0"></span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-2">
                          <span className="block text-[9px] tracking-[0.2em] font-bold text-red-400 uppercase mb-2">AUTHENTIC SOUTH INDIAN FEAST</span>
                          <ul className="space-y-2">
                            {aiResult.gastronomy?.map((item: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-300 font-light">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeAiTab === 'timeline' && (
                      <div className="space-y-4">
                        <div>
                          <span className="block text-[9px] tracking-[0.2em] font-bold text-[#d4af37] uppercase mb-2">BUDGET ALLOCATION</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {aiResult.budgetBreakdown?.map((item: any, idx: number) => (
                              <div key={idx} className="bg-stone-950/60 p-3 rounded-lg border border-stone-900 text-left">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-xs font-semibold text-[#f8f2e2]">{item.category}</span>
                                  <span className="text-xs text-[#d4af37] font-serif">{item.percentage}%</span>
                                </div>
                                <span className="text-[10px] text-[#9b8fa8] font-light block">{item.detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="pt-2">
                          <span className="block text-[9px] tracking-[0.2em] font-bold text-stone-400 uppercase mb-2">MILESTONES</span>
                          <div className="grid grid-cols-2 gap-2 text-left">
                            {aiResult.planningTimeline?.map((item: string, idx: number) => (
                              <div key={idx} className="text-xs text-stone-300 font-light flex items-start gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-stone-500 mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-stone-900 pt-6 mt-6 flex flex-col sm:flex-row items-center gap-4 justify-between">
                  <p className="text-[10px] text-[#9b8fa8] max-w-sm text-center sm:text-left leading-normal">
                    This custom proposal has been dynamically optimized for your phone: <strong className="text-white">{aiPhone}</strong>. Tap below to save and book with Shashanth's lead team.
                  </p>
                  <button 
                    onClick={handleReserveWithAiPlan}
                    className="w-full sm:w-auto px-6 py-3 rounded-lg bg-gradient-to-r from-red-700 to-[#d4af37] hover:scale-[1.02] text-white text-[11px] font-bold tracking-[0.15em] uppercase hover:shadow-[0_0_20px_rgba(138,28,20,0.35)] transition-all duration-300 flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Confirm Proposal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
