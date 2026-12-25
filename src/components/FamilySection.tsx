import { asset, LOGO_URL } from '../data/inviteData';
import { SmartImage } from './Skeletons';
import { WedsArrow } from './SvgSymbols';

export function FamilySection() {
  return (
    <section className="family rv" aria-label="The families">
      <div className="perch" data-art="parrot">
        <SmartImage src={asset('art/parrot.webp')} alt="" aspectRatio="74 / 151" variant="ghost" priority="low" />
      </div>
      <div className="peek" data-art="roseSmall">
        <SmartImage src={asset('art/rose-tree-small.webp')} alt="" aspectRatio="150 / 212" variant="ghost" priority="low" />
      </div>
      <div className="peek2" data-art="fern">
        <SmartImage src={asset('art/fern.webp')} alt="" aspectRatio="140 / 210" variant="ghost" priority="low" />
      </div>

      <div className="page">
        <img
          src={LOGO_URL}
          alt="Kajal & Mihir Wedding Crest"
          className="mk-crest-patra"
          width={112}
          height={128}
          loading="lazy"
          decoding="async"
        />
        <p className="patra-blessing" lang="hi">॥ जय श्री बालाजी ॥</p>
        <svg className="divider" aria-hidden="true">
          <use href="#div" />
        </svg>

        <p className="lead">
          You are cordially invited to the wedding ceremony of
        </p>

        <div className="person">
          <span className="who">Kajal</span>
          <span className="lineage">
            <span className="rel">G/do</span> Smt. Sarla Devi and Shri Sitaram Agarwal
          </span>
          <span className="lineage">
            <span className="rel">D/o</span> Smt. Kavita and Shri Rajeev Agarwal
          </span>
        </div>

        <div className="weds" aria-hidden="true">
          <WedsArrow />
          <span>&amp;</span>
          <WedsArrow mirrored />
        </div>

        <div className="person">
          <span className="who">Mihir</span>
          <span className="lineage">
            <span className="rel">G/so</span> Smt. Savitri Ji and Shri Daulatrai Ji Rachh
          </span>
          <span className="lineage">
            <span className="rel">S/o</span> Smt. Parul Ji and Shri Manish Ji Rachh
          </span>
        </div>

        <svg className="divider" aria-hidden="true">
          <use href="#div" />
        </svg>
      </div>
    </section>
  );
}
