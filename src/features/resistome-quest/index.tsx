import { Component, useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';
import App from './App';
import { RESISTOME_QUEST_RETURN_PATH } from './entry-copy';
import { soundEngine } from './game-engine/audio';
import { loadSavedProgress } from './game-engine/storage';
import type { Language } from './game-engine/types';
import { getTranslation } from './translations';
import './styles/theme.css';

interface BoundaryState {
  failed: boolean;
}

interface BoundaryProps {
  onReturn: () => void;
  children: ReactNode;
}

function fallbackLanguage(): Language {
  return loadSavedProgress().language;
}

class QuestErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  private readonly handleRetry = () => {
    soundEngine.dispose();
    this.setState({ failed: false });
  };

  render() {
    if (!this.state.failed) return this.props.children;

    const language = fallbackLanguage();
    const t = (key: string) => getTranslation(language, key);
    const BackIcon = language === 'ur' ? ArrowRight : ArrowLeft;

    return (
      <div
        dir={language === 'ur' ? 'rtl' : 'ltr'}
        className="rq-root rq-paper-grain flex min-h-[100dvh] items-center justify-center p-4"
      >
        <div
          role="alert"
          className="rq-anim-pop w-full max-w-md rounded-3xl border-2 border-[#383044]/15 bg-[#FFFAF2] p-6 text-center shadow-2xl"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE3CC]">
            <AlertTriangle className="h-6 w-6 text-[#D16552]" />
          </div>
          <h1 className="rq-display mt-4 text-xl font-bold text-[#383044]">{t('integration.errorTitle')}</h1>
          <p className="mt-2 text-sm text-[#6E657A]">{t('integration.errorBody')}</p>

          <div className="mt-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={this.handleRetry}
              className="rq-pressable min-h-[44px] w-full rounded-xl bg-[#3F8286] px-4 py-2.5 text-sm font-bold text-[#FFFAF2] hover:bg-[#2C6165]"
            >
              {t('integration.retry')}
            </button>
            <button
              type="button"
              onClick={this.props.onReturn}
              className="rq-pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#383044]/15 bg-[#FFF7EB] px-4 py-2.5 text-sm font-semibold text-[#383044] hover:bg-[#F6EAD6]"
            >
              <BackIcon className="h-4 w-4 text-[#3F8286]" />
              <span>{t('integration.backToDiscover')}</span>
            </button>
          </div>

          <p className="mt-5 border-t border-[#383044]/10 pt-3 text-[11px] font-medium text-[#6E657A]">
            {t('app.simBanner')}
          </p>
        </div>
      </div>
    );
  }
}

export default function ResistomeQuestPage() {
  const navigate = useNavigate();

  useEffect(() => () => soundEngine.dispose(), []);

  const returnToDiscover = () => navigate(RESISTOME_QUEST_RETURN_PATH);

  return (
    <QuestErrorBoundary onReturn={returnToDiscover}>
      <App onExit={returnToDiscover} />
    </QuestErrorBoundary>
  );
}
