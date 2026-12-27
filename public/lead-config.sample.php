<?php
// Softlogic Energy website: creates a CRM lead for each website enquiry.
//
// IMPORTANT: every new CRM lead sends the customer an automatic WhatsApp/SMS.
//
// To switch this on:
//  1. In the CRM: Settings > Automation > Webforms > Add Webform.
//       Module:       Leads
//       Assigned to:  the person or group who should receive website leads
//       Fields:       Last Name, Mobile Phone, City, Description, Lead Source, Preferred Language
//       Return URL:   leave empty
//  2. Save it, open "Show Form", and copy the value of the hidden field named "publicid"
//     (and the value of the hidden field named "name").
//  3. Paste them below, then rename this file to lead-config.php.
//
// To switch it off again, delete or rename lead-config.php. Enquiries still arrive by email.

return [
  'webform_url' => 'https://softlogicenergy.lk/system/modules/Webforms/capture.php',
  'publicid'    => 'PASTE-THE-PUBLICID-HERE',
  'name'        => 'PASTE-THE-NAME-HERE',
];
