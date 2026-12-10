import './MobileFrame.css';
import { demo } from '../content';

const MobileFrame = () => (
	<div className="dl-demo">
		<div className="dl-phone">
			<iframe
				title={demo.title}
				src={demo.url}
				className="dl-phone-screen"
				loading="lazy"
				referrerPolicy="strict-origin-when-cross-origin"
			/>
		</div>
		<a className="dl-demo-link" href={demo.url} target="_blank" rel="noopener noreferrer">
			{demo.openLabel}
		</a>
	</div>
);

export default MobileFrame;
