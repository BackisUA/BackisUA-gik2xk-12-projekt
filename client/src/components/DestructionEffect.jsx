import React, { useState, useEffect } from "react";
import "./DestructionEffect.css";

function DestructionEffect({ isActive, onComplete }) {
  const [showContentMask, setShowContentMask] = useState(false);
  const [showCars, setShowCars] = useState(false);
  const [showTracks, setShowTracks] = useState(false);
  const [showFadeToBlack, setShowFadeToBlack] = useState(false);
  const [cars, setCars] = useState([]);

  useEffect(() => {
    if (!isActive) return;

    // Skapar en lista med bilar med varierande banor, hastighet och startfördröjning.
    const generatedCars = Array.from({ length: 80 }).map((_, i) => {
      const randomPath = Math.random();
      const startDelay = Math.random() * 2.2;
      const speed = 0.8 + Math.random() * 2.5;
      const colors = [
        "#e63946",
        "#f77f00",
        "#06a77d",
        "#d62828",
        "#ff1744",
        "#c71585",
        "#ff6600",
        "#00ff00",
        "#00ffff",
        "#ff00ff",
      ];

      return {
        id: i,
        startDelay,
        speed,
        color: colors[i % colors.length],
        pathType: Math.floor(randomPath * 5),
      };
    });
    setCars(generatedCars);

    // Döljer underliggande sida medan effekten genomförs.
    setShowContentMask(true);

    // Visar de animerade bilarna.
    setShowCars(true);

    // Startar spåranimationen med en kort fördröjning.
    setTimeout(() => setShowTracks(true), 200);

    // Visar en mörk överlagring för övergången.
    setTimeout(() => setShowFadeToBlack(true), 1600);

    // Avslutar effektfaserna och anropar callback-funktion till överordnad komponent.
    const timeout = setTimeout(() => {
      setShowContentMask(false);
      setShowCars(false);
      setShowTracks(false);
      onComplete?.();
    }, 3800);

    return () => {
      clearTimeout(timeout);
    };
  }, [isActive, onComplete]);

  const getCarPath = (pathType, speed) => {
    const duration = `${2.0 + (3 - speed) * 0.3}s`;
    const delays = {
      0: `car-sweep-h-1 ${duration}`,
      1: `car-sweep-h-2 ${duration}`,
      2: `car-sweep-v ${duration}`,
      3: `car-diagonal-1 ${duration}`,
      4: `car-diagonal-2 ${duration}`,
    };
    return delays[pathType] || delays[0];
  };

  return (
    <>
      {isActive && (
        <>
          {/* Mask som blockerar innehallet bakom animationen. */}
          {showContentMask && <div className="destruction-content-mask"></div>}

          {/* Container med bil-, rök- och spårlager. */}
          {showCars && (
            <div className="rc-racing-container">
              {/* Lager med rök- och dammeffekter. */}
              <div className="dust-cloud dust-1"></div>
              <div className="dust-cloud dust-2"></div>
              <div className="dust-cloud dust-3"></div>
              <div className="dust-cloud dust-4"></div>
              <div className="dust-cloud dust-5"></div>
              <div className="dust-cloud dust-6"></div>

              {/* SVG-lager som ritar spår successivt. */}
              {showTracks && (
                <svg
                  className="tire-tracks"
                  preserveAspectRatio="none"
                  viewBox="0 0 1920 1080"
                >
                  {/* Horisontella spårlinjer. */}
                  <line
                    x1="0"
                    y1="200"
                    x2="1920"
                    y2="180"
                    className="tire-track track-draw-1"
                  />
                  <line
                    x1="0"
                    y1="235"
                    x2="1920"
                    y2="215"
                    className="tire-track track-draw-1"
                    strokeDasharray="15,8"
                  />
                  <line
                    x1="0"
                    y1="350"
                    x2="1920"
                    y2="370"
                    className="tire-track track-draw-2"
                  />
                  <line
                    x1="0"
                    y1="385"
                    x2="1920"
                    y2="405"
                    className="tire-track track-draw-2"
                    strokeDasharray="20,10"
                  />
                  <line
                    x1="0"
                    y1="550"
                    x2="1920"
                    y2="520"
                    className="tire-track track-draw-3"
                  />
                  <line
                    x1="0"
                    y1="590"
                    x2="1920"
                    y2="560"
                    className="tire-track track-draw-3"
                    strokeDasharray="18,9"
                  />
                  <line
                    x1="0"
                    y1="750"
                    x2="1920"
                    y2="780"
                    className="tire-track track-draw-4"
                  />
                  <line
                    x1="0"
                    y1="790"
                    x2="1920"
                    y2="820"
                    className="tire-track track-draw-4"
                    strokeDasharray="22,11"
                  />

                  {/* Vertikala spårlinjer. */}
                  <line
                    x1="300"
                    y1="0"
                    x2="250"
                    y2="1080"
                    className="tire-track track-draw-5"
                    strokeDasharray="25,12"
                  />
                  <line
                    x1="550"
                    y1="0"
                    x2="600"
                    y2="1080"
                    className="tire-track track-draw-5"
                    strokeDasharray="20,10"
                  />
                  <line
                    x1="800"
                    y1="0"
                    x2="750"
                    y2="1080"
                    className="tire-track track-draw-6"
                    strokeDasharray="18,8"
                  />
                  <line
                    x1="1100"
                    y1="0"
                    x2="1150"
                    y2="1080"
                    className="tire-track track-draw-6"
                    strokeDasharray="25,12"
                  />
                  <line
                    x1="1400"
                    y1="0"
                    x2="1350"
                    y2="1080"
                    className="tire-track track-draw-7"
                    strokeDasharray="20,10"
                  />
                  <line
                    x1="1700"
                    y1="0"
                    x2="1750"
                    y2="1080"
                    className="tire-track track-draw-7"
                    strokeDasharray="15,8"
                  />

                  {/* Diagonala spårlinjer. */}
                  <line
                    x1="0"
                    y1="100"
                    x2="1920"
                    y2="950"
                    className="tire-track track-draw-8"
                    strokeDasharray="20,10"
                  />
                  <line
                    x1="1920"
                    y1="100"
                    x2="0"
                    y2="950"
                    className="tire-track track-draw-9"
                    strokeDasharray="20,10"
                  />
                  <line
                    x1="0"
                    y1="300"
                    x2="1920"
                    y2="750"
                    className="tire-track track-draw-8"
                  />
                  <line
                    x1="1920"
                    y1="300"
                    x2="0"
                    y2="750"
                    className="tire-track track-draw-9"
                  />
                </svg>
              )}

              {/* Partikelglimtar som simulerar kollisionseffekter. */}
              <div className="spark-burst spark-1"></div>
              <div className="spark-burst spark-2"></div>
              <div className="spark-burst spark-3"></div>
              <div className="spark-burst spark-4"></div>
              <div className="spark-burst spark-5"></div>
              <div className="spark-burst spark-6"></div>
              <div className="spark-burst spark-7"></div>
              <div className="spark-burst spark-8"></div>
              <div className="spark-burst spark-9"></div>
              <div className="spark-burst spark-10"></div>

              {/* Renderar alla bilar som skapats i state. */}
              {cars.map((car) => (
                <div
                  key={car.id}
                  className={`rc-car car-path-${car.pathType}`}
                  style={{
                    "--car-delay": `${car.startDelay}s`,
                    "--car-speed": car.speed,
                    "--car-color": car.color,
                    "--animation-duration": `${2.0 + (3 - car.speed) * 0.3}s`,
                  }}
                >
                  {/* Bilens kaross och tillhorande detaljer. */}
                  <div className="car-chassis">
                    {/* Framdelen av karossen. */}
                    <div className="car-bumper front"></div>

                    {/* Huvudkaross med farggradient. */}
                    <div
                      className="car-body"
                      style={{
                        background: `linear-gradient(135deg, ${car.color} 0%, ${car.color}dd 100%)`,
                      }}
                    >
                      {/* Hytt. */}
                      <div className="car-cabin"></div>
                      {/* Vindruta. */}
                      <div className="car-window"></div>
                    </div>

                    {/* Spoiler bak. */}
                    <div className="car-spoiler"></div>
                    {/* Bakre stotfångare. */}
                    <div className="car-bumper rear"></div>
                  </div>

                  {/* Hjulkomponenter. */}
                  <div className="car-wheel wheel-front-left"></div>
                  <div className="car-wheel wheel-front-right"></div>
                  <div className="car-wheel wheel-rear-left"></div>
                  <div className="car-wheel wheel-rear-right"></div>

                  {/* Röksvans bakom bilen. */}
                  <div className="smoke-trail"></div>

                  {/* Ljusblixt från strålkastare. */}
                  <div className="headlight-left"></div>
                  <div className="headlight-right"></div>
                </div>
              ))}
            </div>
          )}

          {/* Overlagring som tonar till svart mellan vyer. */}
          {showFadeToBlack && <div className="destruction-fade-to-black"></div>}
        </>
      )}
    </>
  );
}

export default DestructionEffect;
