export const BUSINESS_INFO = {
  nameEn: 'Ravi Paan Bahar',
  nameHi: 'रवि पान बहार',
  phoneDisplay: '9264911233',
  phoneHref: 'tel:+919264911233',
  whatsappNumber: '919264911233',
  whatsappUrl: 'https://wa.me/919264911233',
  addressEn: 'Pandeypur, Lalpur Road, Beside Sabzi Mandi, Varanasi, Uttar Pradesh, India.',
  addressHi: 'पांडेयपुर, लालपुर रोड, सब्जी मंडी के बगल में, वाराणसी, उत्तर प्रदेश, भारत।',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Pandeypur%2C+Lalpur+Road%2C+Beside+Sabzi+Mandi%2C+Varanasi%2C+Uttar+Pradesh%2C+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Pandeypur,+Lalpur+Road,+Beside+Sabzi+Mandi,+Varanasi,+Uttar+Pradesh,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export function buildWhatsAppUrl(message) {
  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
