// Single source of truth for who Hao is. Imported by the page build
// (vite.config.js), the browser bundle, and the Claude worker's knowledge base.

export const profile = {
  name: 'Hao Yin',
  nameNative: '银皓',
  role: 'AI Algorithm Scientist',
  org: 'Beijing Techseed Technology Co., Ltd.',
  emailUser: 'kingyin3613',
  emailDomain: 'foxmail.com',
  links: {
    scholar: 'https://scholar.google.com/citations?user=pB-bgC4AAAAJ&hl=en',
    github: 'https://github.com/kingyin3613',
    linkedin: 'https://www.linkedin.com/in/hao-yin-a86a95166/',
    ringspy: 'https://github.com/kingyin3613/ringspy',
    cv: '/pdf/HaoYin-CV-20261201.pdf',
  },
  hero: {
    title: 'Materials remember.',
    sub: 'I’m Hao Yin, a computational mechanician turned AI algorithm scientist. I model how matter bends, breaks and breathes — and teach machines to learn its laws, from metal plasticity to magnetic fields.',
    hint: 'Press and drag across the lattice. It is a live mass–spring network.',
  },
  summary:
    'Hao Yin is an AI Algorithm Scientist at Beijing Techseed Technology Co., Ltd. (since October 2026), where he builds geometry-general neural-operator surrogates (FNO, GINO) for the 3D magnetic fields of transformers and inductors and a finite-integration (FIT) electromagnetic solver. Before that he was an R&D Engineer at Hitachi Energy, North Asia R&D Center (July–September 2026), working on an eco-friendly 800 kV circuit breaker, and a Research Associate in the Cambridge Solid Mechanics Group (Department of Engineering, University of Cambridge, July 2024 – June 2026) with Prof. Vikram Deshpande, after a postdoc at Northwestern (January–June 2024). His research joins lattice and discrete models of fracture and multiphysics, in-situ full-field measurement (energy-dispersive X-ray diffraction, digital image correlation, X-ray CT with digital volume correlation) and scientific machine learning, notably recurrent neural operators that learn elastoplastic constitutive laws from laboratory X-ray data. He received his PhD in Theoretical and Applied Mechanics from Northwestern University (advisor Gianluca Cusatis), an M.S. in Civil Engineering & Computational Science and Engineering from the University of Illinois Urbana-Champaign and a B.S. from China Agricultural University.',
  tools: [
    'Scientific machine learning in PyTorch: FNO, RNO, GNNs, Transformers; physics-constrained learning, full-field prediction, transfer learning',
    'Scientific computing: PDE discretization, FEM, finite integration, nonlinear constitutive modelling, implicit/explicit time integration, multiphysics coupling, optimization',
    'Python, C++, Fortran, MATLAB, JavaScript; Git, Docker',
    'Abaqus user elements (UEL/VUEL), Ansys Maxwell, Adams, MOOSE, COMSOL, FreeCAD, Rhino',
    'Energy-dispersive X-ray diffraction, digital image correlation, X-ray CT and DVC, MTS testing, 3D printing',
  ],
};

export function email() {
  return `${profile.emailUser}@${profile.emailDomain}`;
}
