export type ProductModel = {
	model: string; // e.g., 'QHCT12N-708F'
	company: string; // e.g., 'Carrier'
	urls: string[]; // product page URLs for this model
};

export const MODELS: ProductModel[] = [
	// Example:
	// {
	//   model: 'QHCT12N-708F',
	//   company: 'Carrier',
	//   urls: [
	//     'https://example-shopify-store.com/products/carrier-qhct12n-708f',
	//     'https://example-woo-store.com/product/carrier-optimax-pro-1hp'
	//   ]
	// }
    {
        model: 'UA55DUE800UXEG',
        company: 'Samsung',
        urls: [
            'https://www.btech.com/ar/p/samsung-55-inch-4k-uhd-smart-led-tv-receiver-ua55due800uxeg?offering_id=b238c5cb-1efb-4e45-9afe-69219a13dd57',
            'https://www.noon.com/egypt-en/samsung-55-inch-4k-uhd-smart-led-tv-with-built-in-receiver-ua55due800uxeg-ua55due800uxeg-black/N70126234V/p/?o=b4122042b50ca5ec&shareId=aa4fefc9-1396-4a3e-9774-f246ff16ee79',
			'https://www.amazon.eg/-/en/Samsung-Inch-UHD-Smart-UA55DU7000UXEG/dp/B0CYR1P7K4/ref=sr_1_2?crid=26E5UVKLNOAZT&dib=eyJ2IjoiMSJ9.O0SVVERRvxWtIZVTP1YU-RpB808x07hhBWBJn2yqggc.bPNS7FHreymD1L9SdTuF6onP2TzhqdGF-SBYoxrzgFw&dib_tag=se&keywords=UA55DUE800UXEG&qid=1759652621&sprefix=ua55due800uxeg%2Caps%2C166&sr=8-2&th=1'
			
		]
    },
];
