import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { useSettings } from '@/contexts/SettingsContext';
import { Language } from '@/i18n/translations';

const Settings = () => {
  const navigate = useNavigate();
  const {
    soundEnabled,
    volume,
    vibrationEnabled,
    language,
    setSoundEnabled,
    setVolume,
    setVibrationEnabled,
    setLanguage,
    t,
    vibrate,
  } = useSettings();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    vibrate(20);
  };

  return (
    <main className="min-h-screen bg-background text-foreground p-6">
      <header className="flex items-center gap-3 max-w-md mx-auto mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          aria-label={t('back')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">{t('settings')}</h1>
      </header>

      <section className="max-w-md mx-auto space-y-8">
        {/* Sound */}
        <article className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {t('sound')}
          </h2>

          <div className="flex items-center justify-between py-2">
            <Label htmlFor="sound-toggle" className="text-base">
              {t('enableSound')}
            </Label>
            <Switch
              id="sound-toggle"
              checked={soundEnabled}
              onCheckedChange={setSoundEnabled}
            />
          </div>

          <div className="space-y-3 py-2">
            <div className="flex items-center justify-between">
              <Label className="text-base">{t('volume')}</Label>
              <output className="text-sm text-muted-foreground tabular-nums">
                {Math.round(volume * 100)}%
              </output>
            </div>
            <Slider
              value={[volume]}
              min={0}
              max={1}
              step={0.05}
              disabled={!soundEnabled}
              onValueChange={([v]) => setVolume(v)}
            />
          </div>
        </article>

        {/* Vibration */}
        <article className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {t('vibration')}
          </h2>
          <div className="flex items-center justify-between py-2">
            <Label htmlFor="vibration-toggle" className="text-base">
              {t('enableVibration')}
            </Label>
            <Switch
              id="vibration-toggle"
              checked={vibrationEnabled}
              onCheckedChange={(v) => {
                setVibrationEnabled(v);
                if (v && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
                  navigator.vibrate(40);
                }
              }}
            />
          </div>
        </article>

        {/* Language */}
        <article className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {t('language')}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={language === 'es' ? 'default' : 'outline'}
              onClick={() => handleLanguageChange('es')}
              className="h-12"
            >
              {t('spanish')}
            </Button>
            <Button
              variant={language === 'en' ? 'default' : 'outline'}
              onClick={() => handleLanguageChange('en')}
              className="h-12"
            >
              {t('english')}
            </Button>
          </div>
        </article>
      </section>
    </main>
  );
};

export default Settings;
