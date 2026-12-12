import { Directive } from "@angular/core";

// Custom directive to enhance the behavior of anchor tags
@Directive({
    selector: 'a[appSafeLink]',
    host: {
        '(click)': 'onConfirmPageLeave($event)',
    },
})
export class SafeLinkDirective {
    constructor() {
        console.log('SafeLinkDirective initialized');
    }

    onConfirmPageLeave(event: MouseEvent) {
        if (!confirm('Are you sure you want to leave this page?')) {
            event.preventDefault();
        }
    }

}