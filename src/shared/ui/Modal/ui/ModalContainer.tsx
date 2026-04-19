import type { FC } from 'react';
import { MODAL_CONTAINER_ID, MODAL_OVERLAY_ID } from '../config';
import { getModalNodeById } from '../utils';

export const ModalContainer: FC = () => {
	const modalContainerNode = getModalNodeById(MODAL_CONTAINER_ID);

	if (!modalContainerNode) {
		const modalTemplate = `
			<div id="${MODAL_CONTAINER_ID}">
				<div id="${MODAL_OVERLAY_ID}" class="my-modal__overlay"></div>
			</div>
		`;

		document.body.insertAdjacentHTML('beforeend', modalTemplate);
	}

	return null;
};
