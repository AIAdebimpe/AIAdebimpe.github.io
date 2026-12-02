
import type { Publication } from '../types/portfolio'

export const publications: Publication[] = [
  {
    id: 'pre-2026-ostwald-ripening',

    title:
      'Time-dependent pore-network modeling of Ostwald ripening in porous media',

    authors: [
      'A. I. Adebimpe',
      'S. Foroughi',
      'B. Bijeljic',
      'M. J. Blunt',
    ],

    year: 2026,
    publicationDate: '2026-09-08',
    journal: 'Physical Review E',
    publisher: 'American Physical Society',
    volume: '114',
    issue: '3',
    articleNumber: '035104',

    doi: '10.1103/kbb7-wbln',
    url: 'https://doi.org/10.1103/kbb7-wbln',

    abstract:
      'Develops a time-dependent pore-network model to investigate ' +
      'gas redistribution in porous media through Ostwald ripening. ' +
      'The framework integrates transient mass transfer and capillary ' +
      'heterogeneity to investigate ganglion evolution, with applications ' +
      'in geological hydrogen, natural gas and carbon dioxide storage.',

    keywords: [
      'Ostwald Ripening',
      'Pore-Network Modelling',
      'Transient Mass Transfer',
      'Multiphase Flow',
      'Capillary Pressure',
      'Geological Gas Storage',
    ],

    type: 'Journal Article',
    status: 'Published',
    featured: true,
  },

  {
    id: 'pre-2024-percolation',

    title:
      'Percolation without trapping: How Ostwald ripening during two-phase displacement in porous media alters capillary pressure and relative permeability',

    authors: [
      'A. I. Adebimpe',
      'S. Foroughi',
      'B. Bijeljic',
      'M. J. Blunt',
    ],

    year: 2024,
    publicationDate: '2024-09-26',
    journal: 'Physical Review E',
    publisher: 'American Physical Society',
    volume: '110',
    issue: '3',
    articleNumber: '035105',

    doi: '10.1103/PhysRevE.110.035105',
    url: 'https://doi.org/10.1103/PhysRevE.110.035105',
    repositoryUrl: 'https://hdl.handle.net/10044/1/117604',

    abstract:
      'Investigates the influence of Ostwald ripening on multiphase ' +
      'displacement and fluid trapping in porous media. The study ' +
      'establishes a percolation-without-trapping framework and ' +
      'demonstrates that conventional measurements can overestimate ' +
      'capillary trapping by 20–25% under the investigated conditions.',

    keywords: [
      'Ostwald Ripening',
      'Percolation Without Trapping',
      'Porous Media',
      'Capillary Pressure',
      'Relative Permeability',
      'Gas Storage',
    ],

    type: 'Journal Article',
    status: 'Published',
    openAccess: true,
    featured: true,
  },

  {
    id: 'njb-2020-airlift-fermenters',

    title:
      'Utilization of Airlift Fermenters in the Mass Propagation of Pseudomonas and Aureobasidium Species for the Bioremediation of Crude Oil Polluted Aquatic Environments',

    authors: [
      'E. L. Ejianreh',
      'E. F. Aransiola',
      'A. I. Adebimpe',
      'B. O. Solomon',
    ],

    year: 2020,
    publicationDate: '2020-03-12',
    journal: 'Nigerian Journal of Biotechnology',
    volume: '36',
    issue: '2',
    pages: '95–113',

    doi: '10.4314/njb.v36i2.11',
    url: 'https://doi.org/10.4314/njb.v36i2.11',

    abstract:
      'Investigates airlift fermentation technology for cultivating ' +
      'microbial communities used in the bioremediation of crude oil ' +
      'contamination in aquatic environments.',

    keywords: [
      'Bioremediation',
      'Airlift Fermentation',
      'Biochemical Engineering',
      'Environmental Engineering',
      'Bioprocess Engineering',
    ],

    type: 'Journal Article',
    status: 'Published',
    featured: false,
  },

  {
    id: '2019-biodiesel-feedstock',

    title:
      'Prospects of biodiesel feedstock as an effective ecofuel source and their challenges',

    authors: [
      'E. F. Aransiola',
      'E. O. Ehinmitola',
      'A. I. Adebimpe',
      'T. D. Shittu',
    ],

    year: 2019,
    journal: 'Advances in Eco-Fuels for a Sustainable Environment',
    pages: '53–87',

    doi: '10.1016/B978-0-08-102728-8.00003-6',
    url: 'https://doi.org/10.1016/B978-0-08-102728-8.00003-6',

    abstract:
      'Examines the potential of biodiesel feedstocks as sustainable ' +
      'alternatives to conventional fossil fuels, considering their ' +
      'prospects and associated challenges.',

    keywords: [
      'Biodiesel',
      'Renewable Energy',
      'Biofuels',
      'Sustainability',
      'Alternative Feedstocks',
    ],

    type: 'Book Chapter',
    status: 'Published',
    featured: false,
  },
]
