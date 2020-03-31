## Custom Ngx-Modal using Directives ##
***************************************
## Author: Shobhit Agrawal
***************************************

## Components:
   # default-modal-directive.component.html [Template File]
   # default-modal-directive.component.scss [Style File]
   # default-modal-directive.component.ts [Angular Component File]
   # default-modal-directive.component.spec.ts [Angular Test File]

## Requirements:
   # Make sure Bootstrap and Ngx-Bootstrap are installed and working properly in your project.

## Integration and Usage:

   # Add 'CommonLibModule' in 'imports' array of your module file.
     $ import { CommonLibModule } from 'common-lib';
    
   # Add '<kpit-default-modal-selector></kpit-default-modal-selector>' selectors in your html file.

   # Use directive property '[toggle]' for opening modal pop-up.
     $ [toggle] accepts boolean value.
     $ Toggle value of this property to open pop-up each time.

     $ Example:

     **** HTML Template ****

        ~ <kpit-default-modal-selector [toggle]="toggleVariable" [type]="'alert'" (okButtonPressed)="buttonPressEvent()"></kpit-default-modal-selector>


     **** Component.ts ****

        ~ public toggleVariable: boolean = false;
        ~ openModal() {      
        ~       this.toggleVariable = !this.toggleVariable
        ~    } 


## Directive Properties:

   # [toggle] : Boolean
    ~ Description: It is used for opening pop-up modal. Hence it is mandatory to use this property in order to open pop-up modal.
                Toggle value from True to False and False to True to open Pop-up modals.

   # [animated] : Boolean
    ~ Description: It is used for enabling or disabling the animation of pop-up.
                Set True to Enable and False to Disable the animation.
                Default Value: True

   # [backdrop] : Boolean
    ~ Description: Includes a modal-backdrop element. It is used for enabling or disabling modal-backdrop.
                Set True to Enable and False to Disable the backdrop.
                Default Value: True
    
   # [class] : String
    ~ Description : It is used for setting bootstrap modal classes to our pop-up.
       
        Some classes that might be useful are:

            'modal-lg' : To use large modal box
            'modal-sm' : To use small modal box
            'modal-dialog-centered' : To keep modal box vertically centered
        
        Default Value: 'modal-lg modal-dialog-centered' 

   # [ignoreBackdropClick] : Boolean
    ~ Description : It is used for enabling or disabling 'Close modal on click on background'.
                Set True to Disable close popup on background click and False to Enable.
                Default Value: True

   # [title] : String
    ~ Description : It is used to set Title which will be visible in our modal pop-up.
                It is not recommended to keep it empty.
                Default Value: Null

   # [content] : String
    ~ Description : It is used to set the Content which will be visible in the body of our modal pop-up.
                It is not recommended to keep it empty.
                Default Value: Null

   # [keyboard] : Boolean
    ~ Description : Closes the modal when escape key is pressed. It is used to enable or disable esc key interruption for closing pop-up.
                Set True to enable Escape key interruption for closing pop-up and False for disabling it.
                Default Value: False

   # [type] : String
    ~ Description : It can be used to select the template of pop-up modal.
                It can take 2 values 'alert' or 'confirmation'.
                Set 'alert' for simple informative dialoge box with single button labelled 'Ok'.
                Set 'confirmation' for pop-ups with decision making questions. It have 2 buttons labelled as 'Yes' and 'Cancel'.
                Default Value: 'alert'

   # [icon] : String
    ~ Description : It can be used for setting an icon in the body content of our pop-up.
                It can take 4 values 'success', 'error', 'warning', 'info'.
                Default Value: Null

   # [eventParams] : Any
    ~ Description : It can be used for setting an event which will be returned on button                 click event.
                Default Value: Null

## Directive Events:

   # (okButtonPressed):
    ~ Description : It is induced when 'OK' button is pressed in case of 'alert' type pop-up.
                    It emits 'Ok Pressed' as event. 

   # (yesButtonPressed):
    ~ Description : It is induced when 'Yes' button is pressed in case of 'confirmation' type pop-up.
                    It emits 'Yes Pressed' as event.

   # (cancelButtonPressed):
    ~ Description : It is induced when 'Cancel' button is pressed in case of 'confirmation' type pop-up.
                    It emits 'Cancel Pressed' as event.