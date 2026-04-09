import https from 'https';

https.get('https://theneeds.pk/products/beard-oil', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const match = data.match(/<meta property="og:image" content="([^"]+)"/);
    if (match) {
      console.log("IMAGE_URL:", match[1]);
    } else {
      const imgMatch = data.match(/<img[^>]+src="([^"]+)"/g);
      console.log("IMAGES:", imgMatch?.slice(0, 10));
    }
  });
});
