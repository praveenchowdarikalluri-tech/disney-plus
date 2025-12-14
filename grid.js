  // Function to generate image cards
  function generateImages(containerClass, images) {
    const container = document.querySelector(containerClass);
    if (!container) {
      console.error("Container not found:", containerClass);
      return;
    }
    images.forEach(src => {
      const wrapper = document.createElement("div");
      wrapper.className = "img-wrapper";

      const img = document.createElement("img");
      img.src = src;
      img.alt = "Latest Release";

      const btn = document.createElement("button");
      btn.className = "hover-btn";
      btn.textContent = "Watch Now";

      wrapper.appendChild(img);
      wrapper.appendChild(btn);
      container.appendChild(wrapper);
    });
  }

  // Array of Latest Releases images
  const latestReleases = [
    "images/l5.webp", "images/l6.avif", "images/l7.webp",
    "images/a14.webp", "images/l9.webp", "images/l10.webp",
    "images/l11.webp", "images/l12.webp", "images/l13.webp",
    "images/l15.webp", "images/a16.webp"
  ];

  const actionMovies = [
    "images/a1.webp", "images/a2.webp", "images/a3.webp",
    "images/a4.webp", "images/a5.webp", "images/a6.webp",
    "images/a7.webp", "images/a8.webp", "images/a9.webp",
    "images/a10.webp", "images/a11.webp", "images/a12.webp",
    "images/a13.webp", "images/a14.webp", "images/a15.webp",
    "images/a16.webp", "images/a17.webp", "images/a18.webp",
    "images/a19.webp", "images/a20.webp"
  ];

  const dramaMovies = [
    "images/d1.webp", "images/d2.webp", "images/d3.webp",
    "images/d4.webp", "images/d5.webp", "images/d6.webp",
    "images/d7.webp", "images/d8.webp", "images/d9.webp",
    "images/d10.webp", "images/d11.webp", "images/d12.webp",
    "images/d13.webp", "images/d14.webp", "images/l15.webp",
    "images/d16.webp", "images/d17.webp", "images/d18.webp",
    "images/d19.webp", "images/d20.webp", "images/d21.webp",
    "images/d22.webp"
  ];

  const topMovies = [
    "images/l50.webp", "images/t1.webp", "images/t2.webp",
    "images/t3.webp", "images/t5.webp", "images/t6.webp",
    "images/t7.webp", "images/t8.webp", "images/t9.webp",
    "images/t10.webp", "images/t11.webp"
  ];

  const documentaryShow= [
    "images/ds1.webp", "images/ds2.webp", "images/ds3.webp",
    "images/ds4.webp", "images/ds5.webp", "images/ds6.webp",
    "images/ds7.webp", "images/ds8.webp", "images/ds9.webp",
    "images/ds10.webp", "images/ds11.webp", "images/ds12.webp",
    "images/ds13.webp", "images/ds14.webp", "images/ds15.webp",
    "images/ds16.webp", "images/ds17.webp", "images/ds18.webp",
    "images/ds19.webp", "images/ds20.webp", "images/ds21.webp",
    "images/ds22.webp", "images/ds23.webp", "images/ds24.webp",
    "images/ds25.webp"
  ];

  const peacockFinest = [
    "images/p1.webp", "images/p2.webp", "images/p3.webp",
    "images/p4.webp", "images/p5.webp", "images/p6.webp",
    "images/p7.webp", "images/p8.webp", "images/p9.webp",
    "images/p10.webp", "images/p11.webp", "images/p12.webp",
    "images/p13.webp", "images/p14.webp" , "images/p15.webp" ,
    "images/p16.webp", "images/p17.webp", "images/p18.webp" ,
    "images/p19.webp", "images/p20.webp", "images/p21.webp" ,
    "images/p22.webp",  "images/p23.webp", "images/p24.webp",
    "images/p25.webp",  "images/p26.webp", "images/p27.webp" ,
    "images/p28.webp", "images/p29.webp", "images/p30.webp"
  ];
  const bigBoss = [
    "images/bb1.webp", "images/bb2.webp" , "images/bb3.webp",
    "images/bb4.webp", "images/bb5.webp", "images/bb6.webp" ,
    "images/bb7.webp", "images/bb8.webp", "images/bb9.webp"
  ];
  const inspirationalMovies = [
    "images/im1.webp", "images/im2.webp", "images/im3.webp",
    "images/im4.webp", "images/im5.webp", "images/im6.webp",
    "images/im15.webp", "images/im7.webp", "images/im8.webp",
    "images/im9.webp", "images/im10.webp", "images/im11.webp",
    "images/im12.webp", "images/im13.webp", "images/im14.webp",
    "images/im15.webp", "images/im16.webp", "images/im17.webp",
    "images/im18.webp", "images/im19.webp", "images/im20.webp",
    "images/im21.webp", "images/im22.webp", "images/im23.webp",
    "images/im24.webp", "images/im25.webp"
  ];
  // Run after page loads
  document.addEventListener("DOMContentLoaded", () => {
    generateImages(".content2", latestReleases);
    generateImages(".content3", actionMovies);
    generateImages(".content5", dramaMovies);
    generateImages(".content6", topMovies);
    generateImages(".content7", documentaryShow);
    generateImages(".content8", peacockFinest);
    generateImages(".con9-images",  bigBoss);
    generateImages(".content10",  inspirationalMovies);

    const sections = [
      ".content2", ".content3", ".content5" , ".content6",  ".content7",
      ".content8",  ".content9",  ".content10"     
    ];
  
    const allSections = sections.map(sel => Array.from(document.querySelectorAll(sel + " .img-wrapper, " + sel + " .img-wrapper1, " + sel + " .img-wrapper3")));
  
    let currentSectionIndex = 0;
    let currentItemIndex = 0;
  
    function focusCurrent() {
      // Remove all previous highlights
      allSections.forEach(section => section.forEach(item => item.classList.remove("focused")));
  
      const currentItem = allSections[currentSectionIndex][currentItemIndex];
      if(currentItem) {
        currentItem.classList.add("focused");
        currentItem.scrollIntoView({behavior: "smooth", block: "nearest", inline: "center"});
        currentItem.focus();
      }
    }
  
    focusCurrent();
  
    document.addEventListener("keydown", e => {
      const currentSection = allSections[currentSectionIndex];
      switch(e.key){
        case "ArrowRight":
          if(currentItemIndex < currentSection.length - 1) currentItemIndex++;
          else if(currentSectionIndex < allSections.length - 1) {
            currentSectionIndex++;
            currentItemIndex = 0;
          }
          focusCurrent();
          e.preventDefault();
          break;
  
        case "ArrowLeft":
          if(currentItemIndex > 0) currentItemIndex--;
          else if(currentSectionIndex > 0){
            currentSectionIndex--;
            currentItemIndex = allSections[currentSectionIndex].length - 1;
          }
          focusCurrent();
          e.preventDefault();
          break;
  
        case "ArrowDown":
          if(currentSectionIndex < allSections.length - 1){
            currentSectionIndex++;
            currentItemIndex = Math.min(currentItemIndex, allSections[currentSectionIndex].length - 1);
          }
          focusCurrent();
          e.preventDefault();
          break;
  
        case "ArrowUp":
          if(currentSectionIndex > 0){
            currentSectionIndex--;
            currentItemIndex = Math.min(currentItemIndex, allSections[currentSectionIndex].length - 1);
          }
          focusCurrent();
          e.preventDefault();
          break;
  
        case "Enter":
          const btn = allSections[currentSectionIndex][currentItemIndex].querySelector(".hover-btn");
          if(btn) btn.click();
          e.preventDefault();
          break;
      }
    });
  });
