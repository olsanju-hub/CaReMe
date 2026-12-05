import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,access} from 'node:fs/promises';
const app=await readFile(new URL('../src/app.mjs',import.meta.url),'utf8');
test('No existe motor clínico anterior',async()=>{assert.deepEqual((await readdir(new URL('../src/',import.meta.url))).sort(),['app.mjs','ic','styles.css']);assert.doesNotMatch(app,/from ['"]\.\/clinical/);});
test('Portada y navegación IC',()=>{for(const title of ['CaHReMe','Valoración integral','Insuficiencia cardiaca','Diagnóstico','Clasificación','Tratamiento','Optimización','Seguimiento','Comorbilidades','Derivación','IC avanzada','IC descompensada'])assert.ok(app.includes(title),title);assert.ok(app.includes('Pendiente de desarrollo'));});
test('Todos los recursos PWA existen',async()=>{const sw=await readFile(new URL('../service-worker.js',import.meta.url),'utf8');const list=JSON.parse(sw.match(/const ASSETS = (\[[\s\S]*?\]);/)[1]);for(const p of list)await access(new URL('../'+p.slice(2).split('?')[0],import.meta.url));assert.ok(!list.some(p=>p.includes('/clinical/')));});

test('Diagnóstico condensado y sin recomendaciones activas',()=>{for(const title of ['Asistente diagnóstico','Sospecha clínica','Pruebas diagnósticas','BNP / NT-proBNP','Ecocardiografía','Referencias científicas'])assert.ok(app.includes(title),title);assert.ok(app.includes('Sin recomendaciones clínicas activas'));assert.ok(app.includes("if(hash==='ic/diagnostico')return diagnosis()"));});

test('Versión de recursos y caché coherente',async()=>{const html=await readFile(new URL('../index.html',import.meta.url),'utf8');const sw=await readFile(new URL('../service-worker.js',import.meta.url),'utf8');const version=app.match(/const BUILD='(\d+)\.(\d+)'/);assert.ok(version,'BUILD explícito');const suffix=version[2];for(const asset of ['app.mjs','styles.css'])assert.ok(html.includes(asset+'?v='+suffix),asset+' actualizado');assert.ok(app.includes('suspicion.mjs?v='+suffix));assert.ok(sw.includes('v'+version[1]+'-'+suffix));for(const asset of ['app.mjs','styles.css','suspicion.mjs'])assert.ok(sw.includes(asset+'?v='+suffix),asset+' cacheado');assert.doesNotMatch(sw,/ignoreSearch:\s*true/);assert.match(sw,/cache:'no-store'/);});

test('Sin selectores de estado administrativo de pruebas',()=>{assert.doesNotMatch(app,/data-investigation|setInvestigation|<span>Estado<\/span>/);});

test('Navegación común: marca de inicio y acceso a evolución',()=>{assert.match(app,/class="app-home-link" data-action="home"/);assert.match(app,/if\(hash==='ic\/clasificacion\/evolucion'\)return evolutionView\(\)/);assert.match(app,/function evolutionView\(\)/);});

test('Los desplegables tienen identidad estable y conservan su apertura en renderizado local',()=>{assert.match(app,/function capturePanels\(/);assert.match(app,/function restorePanels\(/);assert.doesNotMatch(app,/<details(?![^>]*data-panel=)[^>]*>/);assert.match(app,/restorePanels\(app,state\)/);});

test('Conclusión integrada de clasificación y navegación desde portada',()=>{assert.match(app,/if\(hash==='ic\/clasificacion\/conclusion'\)return classificationSummaryView\(\)/);assert.match(app,/classificationSummary\(clinicalContext\)/);assert.match(app,/data-action="classification-summary"/);});

test('Tratamiento abre directamente la pantalla única y conserva rutas antiguas',()=>{assert.match(app,/if\(hash==='ic\/tratamiento'\)return treatmentHome\(\)/);assert.match(app,/function treatmentHome\(\)\{return unifiedTreatment\(\);\}/);assert.match(app,/function treatmentDetail\(id\)\{return treatmentHome\(\);\}/);assert.doesNotMatch(app,/function therapyStepHeader/);});

test('Tratamiento: constantes editables y confirmación compartida sin pasos',()=>{assert.match(app,/function treatmentVitalsView\(d\)/);assert.match(app,/data-therapy-confirm/);assert.match(app,/data-panel="treatment-vitals"/);assert.match(app,/function refreshUnifiedTreatment\(\)/);});

test('Tratamiento: conciliación y propuesta en la misma pantalla',()=>{assert.match(app,/function treatmentMedicationView\(m\)/);assert.match(app,/function unifiedTreatment\(\)/);assert.match(app,/data-med-field/);assert.match(app,/data-med-confirm/);assert.match(app,/Propuesta terapéutica/);});

test('Medicación inline: acordeón, selección rápida y avance de fila',()=>{assert.match(app,/function advanceMedication\(/);assert.match(app,/med-accordion/);assert.match(app,/setMedicationQuickDose/);assert.doesNotMatch(app,/function medOptions\(/);});

test('Lista de medicación agrupada por familias educativas',()=>{assert.match(app,/function medicationCatalogView\(/);assert.match(app,/MEDICATION_FAMILIES/);assert.match(app,/Confirmo que he registrado toda la medicación relevante/);assert.match(app,/data-action="med-add-named"/);});

test('Registro de medicación con frecuencias específicas y alertas acotadas',()=>{assert.match(app,/medicationFrequencyOptions\(m\)/);assert.match(app,/function medicationSafetyView\(/);assert.match(app,/id="med-safety"/);});

test('Propuesta educativa usa motor puro con bloqueos y justificación',()=>{assert.match(app,/function unifiedTreatment\(/);assert.match(app,/treatmentProposal\(clinicalContext\)/);assert.match(app,/Requisitos y fuente/);assert.match(app,/Revisión necesaria antes de proponer cambios/);});

test('Tratamiento: botón explícito, propuesta reactiva y prioridad urgente independiente',()=>{assert.match(app,/data-action="generate-proposal"/);assert.match(app,/case 'generate-proposal':advanceTreatment\(\)/);assert.match(app,/function advanceTreatment\(/);assert.match(app,/function openTreatmentStep\(/);assert.match(app,/function treatmentProfileView\(/);assert.match(app,/proposalRequested=true;\s*refreshUnifiedTreatment\(\)/);assert.match(app,/p.status!=='urgent'&&!proposalRequested/);assert.match(app,/proposalRequested=false;render\(true\)/);assert.match(app,/replace\('unified-urgent',p.status==='urgent'\?unifiedBlockers/);});

test('Clasificación: retorno explícito a Tratamiento independiente de la recomendación clínica',()=>{assert.match(app,/function classificationTreatmentReturn\(\)/);assert.match(app,/\+next\+classificationTreatmentReturn\(\)/);assert.match(app,/r.next.kind==='treatment'\?'':classificationTreatmentReturn\(\)/);assert.match(app,/case 'proposal-return':\{proposalReturn=false;go\('ic\/tratamiento'\)/);});
