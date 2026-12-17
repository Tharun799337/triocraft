import React from 'react';
import { GitMerge, Fingerprint, Database, Cpu, Activity } from 'lucide-react';

export const SystemArchitecture: React.FC = () => {
  return (
    <section id="architecture" className="py-24 w-full">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-linen border border-sand/90 text-sage-ink text-xs font-mono font-semibold mb-3 shadow-sm">
          <GitMerge className="w-3.5 h-3.5" />
          <span>✦ PIPELINE ORCHESTRATION</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-forest">
          System Dataflow Architecture
        </h2>
        <p className="mt-3 text-muted max-w-xl text-sm sm:text-base">
          Real-time processing nodes governing client requests, vector transformations, and low-latency token streaming.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden bg-linen/90 border border-line shadow-card-3d">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
          {/* Stage 01 */}
          <div className="p-5 rounded-2xl bg-panel border border-sand hover:border-sage transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-sage-ink font-bold">STAGE 01</span>
              <Fingerprint className="w-4 h-4 text-sage-ink" />
            </div>
            <h4 className="font-display font-bold text-forest text-base">Ingress &amp; Semantic Filter</h4>
            <p className="text-xs text-muted mt-2 leading-relaxed">
              Zero-trust token verification, prompt injection defense, and query intent taxonomy.
            </p>
            <div className="mt-4 text-[11px] font-mono text-sage-ink font-medium bg-linen px-2.5 py-1 rounded-lg border border-sand inline-block">
              Kong / Redis / Rust Guard
            </div>
          </div>

          {/* Stage 02 */}
          <div className="p-5 rounded-2xl bg-panel border border-sand hover:border-clay transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-clay-ink font-bold">STAGE 02</span>
              <Database className="w-4 h-4 text-clay-ink" />
            </div>
            <h4 className="font-display font-bold text-forest text-base">Hierarchical Retrieval</h4>
            <p className="text-xs text-muted mt-2 leading-relaxed">
              High-dimensional vector lookup merged with graph-structured clinical &amp; enterprise relations.
            </p>
            <div className="mt-4 text-[11px] font-mono text-clay-ink font-medium bg-linen px-2.5 py-1 rounded-lg border border-sand inline-block">
              Qdrant / Neo4j / Cohere
            </div>
          </div>

          {/* Stage 03 */}
          <div className="p-5 rounded-2xl bg-panel border border-sand hover:border-sage transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-sage-ink font-bold">STAGE 03</span>
              <Cpu className="w-4 h-4 text-sage-ink" />
            </div>
            <h4 className="font-display font-bold text-forest text-base">Distributed Inference</h4>
            <p className="text-xs text-muted mt-2 leading-relaxed">
              Continuous batch scheduling, custom speculative decoding, and scalable GPU clusters.
            </p>
            <div className="mt-4 text-[11px] font-mono text-sage-ink font-medium bg-linen px-2.5 py-1 rounded-lg border border-sand inline-block">
              vLLM / Triton / TensorRT
            </div>
          </div>

          {/* Stage 04 */}
          <div className="p-5 rounded-2xl bg-panel border border-sand hover:border-clay transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-clay-ink font-bold">STAGE 04</span>
              <Activity className="w-4 h-4 text-clay-ink" />
            </div>
            <h4 className="font-display font-bold text-forest text-base">3D Spatial Stream</h4>
            <p className="text-xs text-muted mt-2 leading-relaxed">
              Server-Sent Events delivering token streams and real-time interactive 3D WebGL telemetry.
            </p>
            <div className="mt-4 text-[11px] font-mono text-clay-ink font-medium bg-linen px-2.5 py-1 rounded-lg border border-sand inline-block">
              WebSockets / Three.js
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-line/80 flex flex-wrap items-center justify-between text-xs font-mono text-muted gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-sage-ink animate-pulse" />
            <span>
              Cluster Status: <strong className="text-sage-ink">All Nodes Synchronized</strong>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span>P95 Roundtrip: <strong className="text-forest">48ms</strong></span>
            <span>GPU Occupancy: <strong className="text-forest">92.4%</strong></span>
            <span>Token Throughput: <strong className="text-forest">3,400 tok/s</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
};
