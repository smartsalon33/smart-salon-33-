async function run() {
  try {
    const res = await fetch('https://theneeds.pk/products/beard-oil');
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
