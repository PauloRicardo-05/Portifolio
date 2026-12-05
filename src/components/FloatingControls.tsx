import { ArrowUpIcon } from './Icons';

type FloatingControlsProps = {
  showBackToTop: boolean;
};

export function FloatingControls({ showBackToTop }: FloatingControlsProps) {
  return (
    <>
      <button className={`back-to-top ${showBackToTop ? 'visible' : ''}`} id="back-to-top" type="button" aria-label="Voltar ao topo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <ArrowUpIcon />
      </button>
    </>
  );
}
