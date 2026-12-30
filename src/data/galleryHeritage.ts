import type { GalleryCategory, GalleryItem } from './gallery';
import type { TopicKey } from './topics';

// id, title, category, period, place, summary, made of or known for, exam angle, question, answer, 3 wrong
type Row = [string, string, GalleryCategory, string, string, string, string, string, string, string, string, string, string];

const rows: Row[] = [
  ['dilwara-temples', 'Dilwara Temples, Mount Abu', 'temples', '11th-13th century', 'Mount Abu, Rajasthan', 'A group of Jain temples famous for very fine carving in white marble.', 'White marble carving', 'Jain architecture under Solanki-era patrons.', 'The Dilwara temples belong mainly to which faith?', 'Jainism', 'Buddhism', 'Sikhism', 'Zoroastrianism'],
  ['lingaraja-temple', 'Lingaraja Temple, Bhubaneswar', 'temples', '11th century', 'Bhubaneswar, Odisha', 'A large Shiva temple with a tall curved tower, a leading example of the Kalinga style.', 'Kalinga style', 'Compare the Odisha deul with Dravida vimanas.', 'The Lingaraja Temple is an example of which style?', 'Kalinga', 'Dravida', 'Indo-Saracenic', 'Gandhara'],
  ['hoysaleswara-temple', 'Hoysaleswara Temple, Halebidu', 'temples', '12th century', 'Halebidu, Karnataka', 'A Hoysala temple covered in detailed friezes. It is part of a World Heritage listing made in 2023.', 'Soapstone carving', 'Star-shaped platforms and soft stone mark Hoysala work.', 'Halebidu was a capital of which dynasty?', 'Hoysala', 'Chola', 'Pallava', 'Rashtrakuta'],
  ['kumbhalgarh-fort', 'Kumbhalgarh Fort', 'forts', '15th century', 'Rajsamand, Rajasthan', 'A hill fort built under Rana Kumbha, known for its very long wall. Maharana Pratap was born here.', 'A wall about 36 km long', 'One of the Hill Forts of Rajasthan on the World Heritage List.', 'Who built Kumbhalgarh Fort?', 'Rana Kumbha', 'Rana Sanga', 'Man Singh I', 'Rao Jodha'],
  ['jantar-mantar-jaipur', 'Jantar Mantar, Jaipur', 'forts', '18th century', 'Jaipur, Rajasthan', 'An observatory of large masonry instruments for measuring time and tracking the sky.', 'Astronomical instruments, including a giant sundial', 'Links science and culture; on the World Heritage List since 2010.', 'The Jaipur Jantar Mantar was built by:', 'Sawai Jai Singh II', 'Man Singh I', 'Akbar', 'Shah Jahan'],
  ['mysore-palace', 'Mysore Palace', 'forts', 'Completed 1912', 'Mysuru, Karnataka', 'The palace of the Wadiyar rulers, rebuilt after a fire and designed by Henry Irwin.', 'Indo-Saracenic style', 'An example of the Indo-Saracenic mix of styles.', 'Mysore Palace was the seat of which family?', 'Wadiyars', 'Nizams', 'Scindias', 'Holkars'],
  ['bibi-ka-maqbara', 'Bibi Ka Maqbara', 'islamic', '17th century', 'Chhatrapati Sambhajinagar, Maharashtra', 'A Mughal tomb for Dilras Banu Begum, wife of Aurangzeb. Its design recalls the Taj Mahal.', 'A Taj-like garden tomb', 'Late Mughal architecture in the Deccan.', 'Bibi Ka Maqbara commemorates the wife of:', 'Aurangzeb', 'Shah Jahan', 'Jahangir', 'Humayun'],
  ['charaideo-moidams', 'Moidams of Charaideo', 'ancient', 'Ahom period, 13th-19th century', 'Charaideo, Assam', 'Earthen burial mounds of the Ahom royal family, added to the World Heritage List in 2024.', 'Royal mound burials', 'Ahom history and North-East heritage.', 'The Moidams are linked with which dynasty?', 'Ahom', 'Koch', 'Pala', 'Manikya'],
  ['valley-of-flowers', 'Valley of Flowers', 'nature', 'National park since 1982', 'Chamoli, Uttarakhand', 'A high Himalayan valley known for its meadows of alpine flowers in the monsoon.', 'Alpine flower meadows', 'Listed as World Heritage together with Nanda Devi National Park.', 'The Valley of Flowers is in:', 'Uttarakhand', 'Himachal Pradesh', 'Sikkim', 'Arunachal Pradesh'],
];

export const heritageGalleryItems: GalleryItem[] = rows.map(([id, title, category, period, place, summary, known, examAngle, question, correct, ...wrong], i) => {
  const correctIndex = i % 4;
  const options: string[] = [...wrong];
  options.splice(correctIndex, 0, correct);
  return {
    id, title, category, period, place, summary, examAngle,
    facts: [{ label: 'Known for', value: known }, { label: 'Period', value: period }, { label: 'Place', value: place }],
    think: [{ prompt: question, answer: `${correct}. ${examAngle}` }],
    quiz: { question, options, correctIndex },
    topics: [(category === 'nature' ? 'env.biodiversity' : 'cult.art-architecture') as TopicKey],
  };
});
