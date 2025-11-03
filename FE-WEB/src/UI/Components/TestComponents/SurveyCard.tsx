// src/UI/Survay/SurvayCard.tsx
import * as React from 'react';

type Option = { id: string; label: string };

const moodOptions: Option[] = [
  { id: 'happy', label: 'Happy' },
  { id: 'neutral', label: 'Neutral' },
  { id: 'sad', label: 'Sad' },
];

export default function SurveyCard() {
  const [name, setName] = React.useState('');
  const [mood, setMood] = React.useState<Option['id']>('neutral');
  const [agree, setAgree] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Dummy submit handler
    console.log({ name, mood, agree });
    alert(`Submitted!\nName: ${name}\nMood: ${mood}\nAgree: ${agree ? 'Yes' : 'No'}`);
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900">Quick Survay</h2>
      <p className="mt-1 text-sm text-gray-600">
        Just a placeholder UI to prove routing + styling works.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="sv-name" className="block text-sm font-medium text-gray-700">
            Your name
          </label>
          <input
            id="sv-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-600"
          />
        </div>

        {/* Mood */}
        <fieldset>
          <legend className="block text-sm font-medium text-gray-700">
            How do you feel today?
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {moodOptions.map((opt) => {
              const active = mood === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMood(opt.id)}
                  className={[
                    'rounded-xl border px-4 py-2 text-sm transition',
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400',
                    'focus:outline-none focus:ring-4 focus:ring-blue-500/20',
                  ].join(' ')}
                  aria-pressed={active}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Agree */}
        <div className="flex items-start gap-3">
          <input
            id="sv-agree"
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
          />
          <label htmlFor="sv-agree" className="text-sm text-gray-700">
            I agree this is just a dummy component for layout/testing purposes.
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="reset"
            onClick={() => {
              setName('');
              setMood('neutral');
              setAgree(false);
            }}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-gray-400/20"
          >
            Reset
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
          >
            Submit
          </button>
        </div>
      </form>
    </section>
  );
}
