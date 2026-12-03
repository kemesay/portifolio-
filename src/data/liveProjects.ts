export interface LiveProject {
  id: string;
  title: string;
  org: string;
  url: string;
  color: string;
  tag: string;
}

export const liveProjects: LiveProject[] = [
  {
    id: 'souqpass',
    title: 'Souqpass Digital Lending Platform',
    org: 'Cooperative Bank of Oromia',
    url: 'https://souqpass.coopbankoromiasc.com/',
    color: '#00FFB2',
    tag: 'Digital Lending · Live',
  },
  {
    id: 'oda',
    title: 'ODA Transportation',
    org: 'ODA Transportation LLC · United States',
    url: 'https://odatransportation.com/',
    color: '#00D4FF',
    tag: 'Logistics · Mobile · Live',
  },
  {
    id: 'michu',
    title: 'Michu Digital Lending Assistant',
    org: 'Cooperative Bank of Oromia',
    url: 'https://t.me/michudigitallending',
    color: '#FFB800',
    tag: 'AI Lending · Live',
  },
];
