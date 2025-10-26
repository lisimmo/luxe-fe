import {onBeforeUnmount, onMounted} from 'vue'

export default function useClickOutside(
	component: any,
	callback: any,
	excludeComponents?: any
) {
	// fail early if any of the required params is missing
	if (!component) {
		throw new Error('A target component has to be provided.')
	}

	if (!callback) {
		throw new Error('A callback has to be provided.')
	}

	const listener = (event: any) => {
		if (
			event.target === component.value ||
			event.composedPath().includes(component.value)
		) {
			return
		}

		// Handle both single component and array of components to exclude
		if (excludeComponents) {
			const componentsToCheck = Array.isArray(excludeComponents) ? excludeComponents : [excludeComponents];

			for (const excludeComponent of componentsToCheck) {
				if (excludeComponent && excludeComponent.value) {
					if (
						event.target === excludeComponent.value ||
						event.composedPath().includes(excludeComponent.value)
					) {
						return
					}
				}
			}
		}

		if (typeof callback === 'function') {
			callback()
		}
	}

	onMounted(() => {
		window.addEventListener('click', listener)
	})

	onBeforeUnmount(() => {
		window.removeEventListener('click', listener)
	})
}
