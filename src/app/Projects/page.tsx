import Link from 'next/link'
export default function ProjectsPage() {
  const projects = [
    // --- MLE Projects ---
    {
      title: "Xu Lab – Cryo-EM Denoising & Reconstruction",
      timeframe: "Mar 2025 – Present | Carnegie Mellon University",
      description:
        "Developing a novel diffusion-model-based computer vision pipeline for denoising and particle picking in cryogenic electron microscopy (cryo-EM) images. Replacing conventional Noise2Noise approaches with target score matching for improved biological particle reconstruction. Also generated synthetic cryo-ET datasets using PolNet to support deep learning development.",
    },
    
    {
      title: "NeuroMechatronics Lab – Neural Modeling",
      timeframe: "May 2025 – Present | Carnegie Mellon University",
      description:
        "Implementing deep learning models (including RNNs) to optimize the mapping from simulated excitatory input to target motor neuron output. Enhances simulation efficiency and recruitment dynamics in motor neuron models.",
    },
    {
      title: "Adaptive Neurostimulation in Simplified Cortical Network",
      timeframe: "Mar 2025 – May 2025 | Python, PyTorch",
      description:
        "Simulated a Pyr–PV neural circuit and designed a biologically grounded reward function to enhance pyramidal neuron activity while suppressing PV interneuron overactivation. Applied layered adaptive reinforcement learning (Bayesian Optimization, Temporal Difference Learning, Thompson Sampling) to identify effective stimulation patterns.",
    },
    {
      title: "Neural Recovery Prediction from Pre-Post Stroke MRI",
      timeframe: "Mar 2025 – May 2025 | Python, FSL, SimpleITK, PyTorch",
      description:
        "Developed a pipeline for detecting lesion-affected and compensatory brain regions in MRI scans. Extracted spatial features and patient metadata to train Random Forest and Deep Neural Network regressors to predict recovery scores. Explored Graph Attention Networks for functional recovery prediction.",
    },
    {
      title: "Traffic Collision Rate Prediction in Los Angeles",
      timeframe: "Mar 2023 – May 2023 | Python, PyTorch",
      description:
        "Built predictive models incorporating k-means clustering and decision-tree classifiers to identify critical factors behind traffic collisions. Delivered a research paper showing the effectiveness of ML-based event prediction for urban safety.",
    },

    // --- Research Experience ---

    {
      title: "Nano Lab – Stretchable Synaptic Transistors",
      timeframe: "Mar 2023 – May 2024 | University of Southern California",
      description:
        "Contributed to projects on SiO₂-based transistors. Performed material characterization and electrical testing, including SEM analysis and pulse-response testing for artificial synapse plasticity. Co-authored an ACS Nano paper on strain-insensitive, air-stable stretchable carbon nanotube-based synaptic transistor arrays for neuromorphic computing.",
    },

    // --- Other Engineering Projects ---
    {
      title: "Intuitively-Controlled Robotic Arm",
      timeframe: "Jan 2024 – May 2024 | Python, Jetson Xavier NX",
      description:
        "Built an anthropomorphic robotic arm capable of autonomously detecting and grasping objects (e.g., a coffee cup). Designed wireless communication between a PC and Jetson Xavier NX, implemented computer vision algorithms, and mapped object positions into servo motor rotations.",
    },
    {
      title: "Photonic Inverse Design of On-Chip Power Splitter",
      timeframe: "Apr 2024 | MATLAB",
      description:
        "Simulated a 1-to-4 silicon waveguide splitter using 2D Finite Difference Frequency Domain method with perfectly matched layers. Optimized dielectric distribution for low-loss, uniform power splitting.",
    },
    {
      title: "Smart Biosphere in IoT",
      timeframe: "Dec 2022 | Python, Raspberry Pi",
      description:
        "Created an IoT system integrating open-source weather APIs and real-time sensor data to control LED brightness, display conditions on an LCD, and visualize water-level data on Grafana. Used MQTT for efficient IoT communication.",
    },
    {
      title: "IEEE Hack IoT (2nd Place)",
      timeframe: "Apr 2023 | USC IEEE Hackathon",
      description:
        "Collaborated with a team of 4 in a 24-hour hackathon. Developed an IoT-based smart bicycle detection system using multi-sensory data integration. Achieved 2nd place overall.",
    },
  ];

  return (
    <main className="flex flex-col items-center justify-start min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">🚀 My Projects</h1>
      <p className="text-gray-700 mb-8 max-w-2xl text-center">
        A collection of my academic, research, and hackathon projects.  
        Machine Learning & AI-focused projects are listed first.
      </p>

      <div className="grid gap-6 w-full max-w-3xl">
        {projects.map((proj, i) => (
          <div
            key={i}
            className="p-6 bg-white shadow rounded-xl hover:bg-gray-50"
          >
            <h2 className="text-xl font-semibold">{proj.title}</h2>
            <p className="text-gray-500 text-sm">{proj.timeframe}</p>
            <p className="text-gray-600 mt-2">{proj.description}</p>
          </div>
        ))}
      </div>

      {/* Back to home */}
      <Link
        href="/"
        className="mt-12 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700"
      >
        ← Back to Home
      </Link>
    </main>
  );
}
