<section id="results" ws:style={css`background-color: #f9fafb; border-bottom: 1px solid #e5e7eb;`}>
  <div ws:style={css`max-width: 1200px; margin: 0 auto; padding: 88px 28px;`}>
    <div ws:style={css`display: flex; align-items: center; gap: 10px; margin-bottom: 14px;`}>
      <span ws:style={css`width: 10px; height: 10px; background-color: #5ceb93; display: inline-block;`}></span>
      <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #666666; margin: 0;`}>02 — Measured results</p>
    </div>
    <h2 ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 40px; line-height: 1.08; letter-spacing: -0.02em; color: #000000; margin: 0 0 48px 0; @media (max-width: 767px) { font-size: 30px; }`}>Measured, in public</h2>

    <div ws:style={css`display: grid; grid-template-columns: 5fr 6fr; gap: 40px; align-items: stretch; margin-bottom: 40px; @media (max-width: 991px) { grid-template-columns: 1fr; }`}>
      <figure ws:style={css`margin: 0; background-color: #0d0f0d; border-radius: 12px; min-height: 320px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 28px; text-align: center;`}>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #5ceb93; margin: 0;`}>Placeholder</p>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 12px; line-height: 1.6; color: #9aa39c; margin: 0; max-width: 30em;`}>AutoCFD5 workshop slides — input STL, mesh statistics, drag comparison (public on autocfd.org, October 2026)</p>
      </figure>
      <div ws:style={css`display: flex; flex-direction: column; justify-content: center;`}>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #666666; margin: 0 0 6px 0;`}>AutoCFD5 — Bologna, October 2026</p>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 14px; color: #666666; margin: 0 0 22px 0;`}>ChopMesh entered the DrivAer Notchback comparison at the Automotive CFD Prediction Workshop. The presentation is published on the workshop site. Input: a decimated STL with open and duplicate panels, un-repaired, imported directly.</p>
        <div ws:style={css`display: grid; grid-template-columns: 1fr 1fr; gap: 22px 28px;`}>
          <div><p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 40px; letter-spacing: -0.02em; color: #000000; margin: 0; line-height: 1;`}>0.269</p><p ws:style={css`font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.5; color: #333333; margin: 6px 0 0 0;`}>URANS Cd on 80 cores, against a 0.272 reference assembled by the workshop organisers</p></div>
          <div><p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 40px; letter-spacing: -0.02em; color: #000000; margin: 0; line-height: 1;`}>32.2M</p><p ws:style={css`font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.5; color: #333333; margin: 6px 0 0 0;`}>cells — 64.4% hexahedra, 180-cell base grid refined to level 7, four prism layers from 0.73 to 2.0 mm</p></div>
          <div><p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 40px; letter-spacing: -0.02em; color: #000000; margin: 0; line-height: 1;`}>0</p><p ws:style={css`font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.5; color: #333333; margin: 6px 0 0 0;`}>negative cells (checkMesh) · 69.8° max non-orthogonality · 3.99 max skewness</p></div>
          <div><p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 40px; letter-spacing: -0.02em; color: #000000; margin: 0; line-height: 1;`}>y+≈26</p><p ws:style={css`font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.5; color: #333333; margin: 6px 0 0 0;`}>average near-wall y+ (RANS Cd 0.293 on a 16-core laptop)</p></div>
        </div>
      </div>
    </div>

    <div ws:style={css`display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 40px; @media (max-width: 991px) { grid-template-columns: 1fr; }`}>
      <div ws:style={css`background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 28px; display: flex; flex-direction: column; gap: 14px;`}>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #666666; margin: 0;`}>Pipeline Organics — UK SME, bio-fuel cells</p>
        <p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 34px; letter-spacing: -0.02em; color: #000000; margin: 0; line-height: 1.1;`}>£23k–£38k<span ws:style={css`font-size: 16px; font-weight: 600; color: #333333;`}> per year</span></p>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 14px; line-height: 1.6; color: #333333; margin: 0;`}>Estimated annual benefit, mostly licence fees no longer paid. Meshing time halved, commercial CFD licence costs removed, payback within one month. Runs inside a production OpenFOAM workflow.</p>
        <blockquote ws:style={css`margin: auto 0 0 0; padding: 14px 0 0 0; border-top: 1px solid #e5e7eb; font-family: 'Inter', sans-serif; font-size: 15px; line-height: 1.6; color: #000000;`}>"ChopMesh made OpenFOAM viable as a scalable, licence-free production CFD platform."<span ws:style={css`display: block; margin-top: 8px; font-size: 12px; color: #666666;`}>Customer story, January 2026</span></blockquote>
      </div>
      <div ws:style={css`background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 28px; display: flex; flex-direction: column; gap: 14px;`}>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #666666; margin: 0;`}>Spherene — thermal lattice generation</p>
        <p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 34px; letter-spacing: -0.02em; color: #000000; margin: 0; line-height: 1.1;`}>44M elements<span ws:style={css`font-size: 16px; font-weight: 600; color: #333333;`}>, 22M points</span></p>
        <p ws:style={css`font-family: 'Inter', sans-serif; font-size: 14px; line-height: 1.6; color: #333333; margin: 0;`}>Thin-walled lattice heat exchanger meshed at print resolution, then static FEA. Also published: 1.2M- and 9M-element meshes, and a conjugate heat-transfer case — 7.0M elements cold fluid, 6.8M hot, 7.5M solid — set up in five minutes, straight from implicit design in nTOP.</p>
        <p ws:style={css`margin: auto 0 0 0; padding: 14px 0 0 0; border-top: 1px solid #e5e7eb; font-family: 'Inter', sans-serif; font-size: 12px; color: #666666;`}>Spherene case studies, public</p>
      </div>
    </div>

    <blockquote ws:style={css`margin: 0 auto 40px auto; max-width: 56em; text-align: center; padding: 12px 24px 0 24px;`}>
      <p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 600; font-size: 26px; line-height: 1.3; letter-spacing: -0.01em; color: #000000; margin: 0 0 14px 0; @media (max-width: 767px) { font-size: 21px; }`}>"ChopMesh's minimal set of parameters and rapid processing saved me a noticeable amount of time during an iterative design process, allowing me to focus on exploring ambitious geometries rather than cater to meshing."</p>
      <cite ws:style={css`font-family: 'Inter', sans-serif; font-style: normal; font-size: 13px; color: #666666;`}>Joshua West — PhD student, University of Bath, on placement at the UK Astronomy Technology Centre (LinkedIn)</cite>
    </blockquote>

    <div ws:style={css`display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border-top: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb; @media (max-width: 991px) { grid-template-columns: 1fr; }`}>
      <div ws:style={css`padding: 26px 28px; border-right: 1px solid #e5e7eb; @media (max-width: 991px) { border-right: none; border-bottom: 1px solid #e5e7eb; }`}><p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 44px; letter-spacing: -0.02em; color: #000000; margin: 0;`}>~6 min</p><p ws:style={css`font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.55; color: #333333; margin: 8px 0 0 0;`}>per aircraft variant — 125 variants meshed, reporting via 3druck</p></div>
      <div ws:style={css`padding: 26px 28px; border-right: 1px solid #e5e7eb; @media (max-width: 991px) { border-right: none; border-bottom: 1px solid #e5e7eb; }`}><p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 44px; letter-spacing: -0.02em; color: #000000; margin: 0;`}>45M</p><p ws:style={css`font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.55; color: #333333; margin: 8px 0 0 0;`}>elements in under five minutes — 1.1 m lattice heat exchanger, 3 mm walls, reported by 3druck</p></div>
      <div ws:style={css`padding: 26px 28px;`}><p ws:style={css`font-family: 'AlbertSans', sans-serif; font-weight: 700; font-size: 44px; letter-spacing: -0.02em; color: #000000; margin: 0;`}>~5 min</p><p ws:style={css`font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.55; color: #333333; margin: 8px 0 0 0;`}>per part on a desktop — the company's own target</p></div>
    </div>
  </div>
</section>
