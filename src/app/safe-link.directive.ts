import { Directive, input } from "@angular/core";

// Custom Attribute Directive to enhance the behavior of anchor tags
@Directive({
    selector: 'a[appSafeLink]',
    host: {
        '(click)': 'onConfirmPageLeave($event)',
    },
})
export class SafeLinkDirective {

    queryParam = input('my-app', { alias: 'appSafeLink' });

    constructor() {
        //console.log('SafeLinkDirective initialized');
    }

    onConfirmPageLeave(event: MouseEvent) {
        if (!confirm('Are you sure you want to leave this page?')) {
            event.preventDefault();
        } else {
            // Allow navigation to proceed
            const address = (event.target as HTMLAnchorElement).href;
            (event.target as HTMLAnchorElement).href = address + '?from=' + this.queryParam();
        }
    }

}