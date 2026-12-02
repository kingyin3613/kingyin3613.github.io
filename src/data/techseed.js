// The Techseed card, shown after the Fields chapter. Source: CV (December 2026).

export const techseed = {
  id: 'techseed',
  name: 'Techseed',
  org: 'Beijing Techseed Technology Co., Ltd.',
  role: 'AI Algorithm Scientist',
  since: 'Oct 2026 – now',
  tagline: 'From geometry to magnetic field in one forward pass.',
  lede: 'Transformers and inductors are designed by trial: draw a geometry, mesh the air around it, solve Maxwell’s equations, read off the inductance, change the geometry, solve again. I work on cutting that loop short with neural operators that map geometry, materials and excitation straight to the 3D magnetic field, and on the solver that produces their training data.',
  flow: [
    { k: 'Geometry', v: 'cores, windings, gaps' },
    { k: 'Materials', v: 'permeability, conductivity' },
    { k: 'Excitation', v: 'currents, frequency' },
    { k: 'Operator', v: 'FNO · GINO · graphs' },
    { k: 'Field', v: 'B and H in 3D' },
    { k: 'Design', v: 'inductance, inverse design' },
  ],
  projects: [
    {
      title: 'Geometry-general EM surrogates and neural operators',
      points: [
        'Operator mappings from geometry, material distributions and excitations to 3D magnetic fields (B, H), for rapid inductance evaluation and inverse design.',
        'FNO and GINO models on unified geometry and material representations in a fixed 3D air-enclosed domain; multiscale graph learning and hybrid global–local architectures.',
        'Physical-consistency constraints, nonlocal losses and local field corrections at material interfaces and in high-gradient regions, validated on held-out structures.',
        'Automated parametric Maxwell simulation, full-field data extraction and PyTorch training pipelines across product families.',
      ],
    },
    {
      title: 'High-performance electromagnetic solver',
      points: [
        '3D electromagnetic solvers based on the finite integration technique (FIT), on nonuniform grids with numerical acceleration.',
        'Integration of the in-house solver with AI surrogates, so that each improves the other.',
      ],
    },
  ],
  tags: ['PyTorch', 'FNO', 'GINO', 'Graph learning', 'Physics-constrained learning', 'Finite integration technique', 'Ansys Maxwell'],
  before: 'Before Techseed (July – September 2026): R&D Engineer at Hitachi Energy, North Asia R&D Center, on an eco-friendly 800 kV circuit breaker — pressure-vessel strength, Adams multibody dynamics of the drive train, explicit FEM of bolt pretension and stress waves.',
};
