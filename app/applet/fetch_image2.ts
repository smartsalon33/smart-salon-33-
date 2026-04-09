async function run() {
  try {
    const res = await fetch('https://www.urbanbeauty.pk/products/keratin-nutrition-moisturizing-smooth-hair-serum-80ml');
    const data = await res.text();
    const urls = data.match(/https:\/\/[^"'\s]+\.(jpg|jpeg|png|webp)/gi);
    if (urls) {
      console.log("FOUND URLS:", [...new Set(urls)].slice(0, 10));
    } else {
      console.log("No images found");
    }
  } catch (e) {
    console.error(e);
  }
}
run();
